package main

import (
	"database/sql"
	"fmt"
	"sort"
	"strings"
	"time"
)

func date(s string) time.Time { v, _ := time.Parse(time.RFC3339, s); return v }
func validateForm(f Form) error {
	if f.Consent != consent {
		return reject("请确认并同意发送工单信息")
	}
	for _, field := range []struct {
		label, value string
		min, max     int
	}{
		{"标题", f.Title, 5, 80}, {"问题描述", f.Problem, 10, 2000},
		{"预期结果", f.Expected, 2, 500}, {"项目别名", f.Alias, 0, 60},
		{"联系方式", f.Contact, 0, 100}, {"技术栈", f.Stack, 0, 200},
		{"已尝试的方法与脱敏报错", f.Tried, 0, 2000},
	} {
		if !valid(field.value, field.min, field.max) {
			if field.min == 0 {
				return reject(fmt.Sprintf("请检查%s，最多 %d 个字", field.label, field.max))
			}
			return reject(fmt.Sprintf("%s需填写 %d–%d 个字，首尾空格不计入最低字数", field.label, field.min, field.max))
		}
	}
	if len(f.Done) > 10 {
		return reject("已完成阶段最多选择 10 个")
	}
	if !one(f.Category, "需求", "AI 编程", "构建", "部署", "域名", "工具", "其他") {
		return reject("请重新选择问题分类")
	}
	if !one(f.Tool, "", "requirements", "nginx", "agents", "checklist") {
		return reject("请重新选择相关工具")
	}
	if f.Kind != "" && focus[f.Kind] == "" {
		return reject("无效项目类型")
	}
	for _, stage := range append(f.Done, f.Stage) {
		if !one(stage, "", "scope", "design", "stack", "code", "test", "host", "deploy", "domain", "release", "care") {
			return reject("无效阶段")
		}
	}
	if sensitive.MatchString(fmt.Sprint(f)) {
		return reject("请移除密码、令牌、验证码等私密内容")
	}
	return nil
}
func (d *desk) all(tx *sql.Tx, visit func(Ticket)) error {
	rows, err := tx.Query("SELECT id,data FROM tickets ORDER BY created DESC")
	if err != nil {
		return err
	}
	defer rows.Close()
	for rows.Next() {
		var id string
		var blob []byte
		var t Ticket
		if err = rows.Scan(&id, &blob); err != nil {
			return err
		}
		if err = d.read(id, blob, &t); err != nil {
			return err
		}
		visit(t)
	}
	return rows.Err()
}
func weekStart(now time.Time) int64 {
	now = now.In(shanghai)
	start := now.AddDate(0, 0, -(int(now.Weekday())+6)%7)
	return time.Date(start.Year(), start.Month(), start.Day(), 0, 0, 0, 0, shanghai).Unix()
}

// The audit entry is committed atomically with the ticket, and survives reopening.
func weeklyUsed(tx *sql.Tx, start int64) (int, error) {
	var count int
	err := tx.QueryRow(`SELECT count(*) FROM tickets t WHERE created>=? AND NOT EXISTS
 (SELECT 1 FROM audit WHERE ticket=t.id AND actor='admin' AND action='释放名额')`, start).Scan(&count)
	return count, err
}

func (d *desk) list(tx *sql.Tx, opts Options) (result, error) {
	items := []Ticket{}
	income, refund := 0, 0
	err := d.all(tx, func(t Ticket) {
		t.Messages = nil
		t.Notes = nil
		t.Form = Form{Alias: t.Form.Alias, Kind: t.Form.Kind, Stage: t.Form.Stage, Title: t.Form.Title, Category: t.Form.Category}
		for i, o := range t.Orders {
			income += o.Received
			refund += o.Refunded
			t.Orders[i].Terms = ""
			t.Orders[i].Scope = ""
			t.Orders[i].Reason = ""
		}
		items = append(items, t)
	})
	if err != nil {
		return nil, err
	}
	rank := func(t Ticket) int64 {
		if n := len(t.Orders); n > 0 {
			o := t.Orders[n-1]
			if one(o.RefundStatus, "待审核", "退款中", "退款异常") || o.Status == "待核款" {
				return 0
			}
			if o.Status == "已收款" {
				return date(o.Due).Unix()
			}
			if o.Status == "待评估" {
				return 1<<33 + t.Created
			}
		}
		if one(t.State, "已解决", "已归档", "已撤回") {
			return 1<<40 + t.Created
		}
		return 1<<35 + t.Created
	}
	sort.SliceStable(items, func(i, j int) bool { return rank(items[i]) < rank(items[j]) })
	start := weekStart(time.Now())
	used, err := weeklyUsed(tx, start)
	if err != nil {
		return nil, err
	}
	rows, err := tx.Query("SELECT stamp,actor,action,ticket FROM audit ORDER BY seq DESC LIMIT 100")
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	logs := []result{}
	for rows.Next() {
		var stamp int64
		var actor, a, id string
		if err = rows.Scan(&stamp, &actor, &a, &id); err != nil {
			return nil, err
		}
		logs = append(logs, result{"At": stamp, "Actor": actor, "Action": a, "ID": id})
	}
	return result{"WeekStart": start, "WeeklyUsed": used, "Items": items, "Settings": opts, "Income": income, "Refund": refund, "Logs": logs}, rows.Err()
}

func (d *desk) reserve(tx *sql.Tx, order Order, opts Options) error {
	due := date(order.Due).In(shanghai)
	n := 0
	overlap := false
	err := d.all(tx, func(t Ticket) {
		for _, o := range t.Orders {
			if !one(o.Status, "待确认", "待付款", "待核款", "已收款", "已交付") {
				continue
			}
			if o.Status == "待确认" && date(o.Expires).Before(time.Now()) {
				continue
			}
			slot := date(o.Due).In(shanghai)
			if slot.Format("2006-01-02") == due.Format("2006-01-02") {
				n++
			}
			if o.Level == "专业支持" && order.Level == o.Level && slot.Sub(due).Abs() < time.Hour {
				overlap = true
			}
		}
	})
	if err != nil {
		return err
	}
	if overlap || n >= opts.Daily {
		return reject("预约冲突或当天名额已满，请改选时间")
	}
	return nil
}
func (d *desk) apply(tx *sql.Tx, t *Ticket, in Input, admin bool, opt Options) error {
	if t.State == "已清理" {
		return reject("本工单已完成隐私清理，请另行提交")
	}
	if len(t.Messages)+len(t.Notes) > 500 && !admin && !one(in.Action, "申请退款", "报告付款", "已解决") {
		return reject("本单已达留言上限，请使用站点联系邮箱")
	}
	now := time.Now()
	msg := strings.TrimSpace(in.Text)
	if !valid(in.Text, 0, 3000) || sensitive.MatchString(msg) {
		return reject("内容过长或包含疑似凭据，请先脱敏")
	}
	from := "用户"
	if admin {
		from = "肥猫"
	}
	say := func(text string) { t.Messages = append(t.Messages, Message{now.Unix(), from, text}) }
	var o *Order
	if n := len(t.Orders); n > 0 {
		o = &t.Orders[n-1]
	}
	closed := one(t.State, "已解决", "已归档", "已撤回")
	busy := o != nil && (one(o.Status, "待评估", "待确认", "待付款", "待核款", "已收款") || one(o.RefundStatus, "待审核", "退款中", "退款异常"))
	if admin {
		switch in.Action {
		case "释放名额":
			if t.Created < weekStart(now) {
				return reject("只能释放本周提交的工单名额")
			}
			if t.Released {
				return reject("该工单已释放名额")
			}
			t.Released = true
			return nil
		case "备注":
			if msg == "" {
				return reject("请填写内部备注")
			}
			t.Notes = append(t.Notes, Message{now.Unix(), from, msg})
			return nil
		case "回复", "补问", "受理", "归档", "重开":
			if closed && in.Action != "重开" {
				return reject("请先重开工单")
			}
			if in.Action == "归档" && busy {
				return reject("仍有未结事项")
			}
			if one(in.Action, "回复", "补问") && msg == "" {
				return reject("请填写回复")
			}
			t.State = map[string]string{"回复": "待验证", "补问": "待补充", "受理": "处理中", "归档": "已归档", "重开": "处理中"}[in.Action]
			say(in.Action + "　" + msg)
			return nil
		}
	} else {
		switch in.Action {
		case "补充", "已解决", "撤回", "重开":
			if closed && in.Action != "重开" {
				return reject("请先重开工单")
			}
			if one(in.Action, "撤回", "已解决") && busy {
				return reject("请先处理未结服务申请或退款")
			}
			if in.Action == "撤回" && t.State != "待受理" {
				return reject("已受理，请留言联系肥猫")
			}
			if in.Action == "补充" && msg == "" {
				return reject("请填写补充说明")
			}
			t.State = map[string]string{"补充": "待处理", "已解决": "已解决", "撤回": "已撤回", "重开": "待处理"}[in.Action]
			say(in.Action + "　" + msg)
			return nil
		case "申请":
			if closed || busy || o != nil && o.Received > o.Refunded {
				return reject("请先处理现有服务，其他问题请另开工单")
			}
			if opt.Mode != "开放接单" || !date(opt.Until).After(now) {
				return reject("付费申请暂未开放，普通工单保持有效")
			}
			if !one(in.Level, "专业支持", "加急处理") {
				return reject("无效服务")
			}
			price := opt.Fast
			if in.Level == "专业支持" {
				price = opt.Pro
			}
			if in.Amount != price {
				return conflict
			}
			t.Orders = append(t.Orders, Order{Level: in.Level, Price: price, Created: now.Unix(), Status: "待评估"})
			say("申请" + in.Level + "，等待确认，尚未收费。" + msg)
			return nil
		}
	}
	if o == nil {
		return reject("没有待处理的服务")
	}
	if !admin {
		switch in.Action {
		case "取消申请":
			if !one(o.Status, "待评估", "待确认") {
				return reject("已确认报价后请联系肥猫核账取消")
			}
			o.Status = "已取消"
		case "同意报价":
			if o.Status != "待确认" || !date(o.Expires).After(now) || !opt.Billing {
				return reject("报价不可用，请重新联系肥猫")
			}
			o.Status = "待付款"
		case "报告付款":
			if o.Status != "待付款" {
				return conflict
			}
			o.Status = "待核款"
		case "申请退款":
			if o.Received <= o.Refunded || msg == "" || one(o.RefundStatus, "待审核", "退款中", "退款异常") {
				return reject("请核对付款状态并填写原因")
			}
			o.RefundStatus = "待审核"
			o.Reason = msg
			t.State = "售后处理中"
		default:
			return forbidden
		}
	} else {
		switch in.Action {
		case "报价":
			if !opt.Billing || opt.Mode != "开放接单" || !date(opt.Until).After(now) || o.Status != "待评估" || !valid(msg, 10, 2000) {
				return reject("需开启接单和报价，且明确服务范围")
			}
			if !date(in.Expires).After(now) || !date(in.Due).After(date(in.Expires)) || date(in.Due).After(now.Add(90*24*time.Hour)) {
				return reject("请核对有效期与交付时间")
			}
			o.Expires = in.Expires
			o.Due = in.Due
			o.Scope = msg
			o.Terms = opt.Terms
			o.Status = "待确认"
			if err := d.reserve(tx, *o, opt); err != nil {
				return err
			}
		case "拒绝申请", "核实未收款取消":
			if msg == "" || in.Action == "拒绝申请" && !one(o.Status, "待评估", "待确认") || in.Action == "核实未收款取消" && !one(o.Status, "待付款", "待核款") {
				return reject("请核实状态并注明原因")
			}
			o.Status = "已取消"
		case "确认到账", "确认退款":
			cents := in.Amount
			if !valid(in.Reference, 4, 120) || cents <= 0 || in.Paid < o.Created || in.Paid > now.Unix()+60 {
				return reject("请填写真实交易参考号、金额与交易时间")
			}
			if in.Action == "确认到账" {
				if !one(o.Status, "待核款", "待付款") || cents != o.Price || o.Received != 0 {
					return reject("金额或订单状态不符，请先核账")
				}
				o.Received = cents
				o.Paid = in.Paid
				o.Status = "已收款"
				if in.Paid > date(o.Expires).Unix() {
					o.Status = "异常款"
					o.RefundStatus = "待审核"
					o.Reason = "逾期到账，请核实并退款"
				}
				t.State = "处理中"
			} else {
				if !one(o.RefundStatus, "退款中", "退款异常") || cents != o.Pending || cents+o.Refunded > o.Received || in.Paid < o.Paid {
					return reject("退款金额或状态不符")
				}
				o.Refunded += cents
				o.Pending = 0
				o.RefundStatus = "已退款"
				cents = -cents
				if o.Refunded == o.Received {
					o.Status = "已全退"
				}
			}
			_, err := tx.Exec("INSERT INTO ledger VALUES(?,?,?,?)", digest(strings.TrimSpace(in.Reference)), t.ID, cents, in.Paid)
			if err != nil {
				return reject("交易号已登记或记录失败，需核账")
			}
			msg = fmt.Sprintf("¥%.2f　%s", float64(in.Amount)/100, msg)
		case "交付":
			if o.Status != "已收款" || !valid(msg, 20, 3000) || one(o.RefundStatus, "退款中", "退款异常", "待审核") {
				return reject("请核对实收状态并填写至少 20 字交付摘要")
			}
			o.Status = "已交付"
			o.Delivered = now.Unix()
			t.State = "待验证"
		case "审核退款":
			if o.RefundStatus != "待审核" || in.Amount <= 0 || in.Amount > o.Received-o.Refunded {
				return reject("请核对可退款余额")
			}
			o.Pending = in.Amount
			o.RefundStatus = "退款中"
		case "拒绝退款":
			if o.RefundStatus != "待审核" || msg == "" || o.Status == "异常款" {
				return reject("需注明拒绝原因，异常款不能拒退")
			}
			o.RefundStatus = "已拒绝"
		case "退款异常":
			if o.RefundStatus != "退款中" || msg == "" {
				return reject("请注明退款失败原因")
			}
			o.RefundStatus = "退款异常"
		default:
			return reject("状态或操作无效")
		}
	}
	say(in.Action + "　" + msg)
	return nil
}
