package main

import (
	"encoding/json"
	"fmt"
	"net/http/httptest"
	"strings"
	"testing"
	"time"
)

func newDesk(t *testing.T) *desk {
	t.Helper()
	d, err := openDesk(t.TempDir(), token(32), digest(token(32)), false)
	if err != nil {
		t.Fatal(err)
	}
	t.Cleanup(func() { d.db.Close() })
	return d
}
func setup(t *testing.T, d *desk) Options {
	t.Helper()
	cfg := Options{Mode: "开放接单", Fast: 3990, Pro: 9990, Until: time.Now().Add(time.Hour).Format(time.RFC3339), Billing: true, Terms: "测试专用服务范围和退款约定，限一个具体技术支持问题", Weekly: 4, Daily: 1, Version: 1}
	v, err := d.run("admin/settings", Input{Settings: cfg}, "admin")
	if err != nil {
		t.Fatal(err)
	}
	return v.(Options)
}
func sample() Input {
	return Input{Key: token(32), Form: Form{Category: "部署", Title: "单页面刷新错误", Problem: "刷新页面时无法正常打开详情", Expected: "正常展示", Contact: "private@example.invalid", Consent: consent}}
}

func TestDeskMoneyAndPrivacy(t *testing.T) {
	d := newDesk(t)
	setup(t, d)
	input := sample()
	r, err := d.run("create", input, "")
	if err != nil {
		t.Fatal(err)
	}
	ticket := r.(Ticket)
	if ticket.Form.Contact != "" {
		t.Fatal("contact leaked")
	}
	r, err = d.run("create", input, "")
	if err != nil || r.(Ticket).ID != ticket.ID {
		t.Fatal("duplicate creation")
	}
	input.Form.Title = "重复提交不同内容"
	if _, err = d.run("create", input, ""); err == nil {
		t.Fatal("accepted conflicting retry")
	}
	if _, err = d.run("view", Input{ID: ticket.ID}, "other"); err == nil {
		t.Fatal("wrong ticket")
	}
	mutate := func(admin, allowed bool, action string, i Input) {
		t.Helper()
		path, owner := "action", ticket.ID
		if admin {
			path = "admin/action"
			owner = "admin"
		}
		i.ID = ticket.ID
		i.Version = ticket.Version
		i.Action = action
		value, e := d.run(path, i, owner)
		if allowed != (e == nil) {
			t.Fatalf("action %s want %v got %v", action, allowed, e)
		}
		if e == nil {
			ticket = value.(Ticket)
		}
	}
	mutate(true, true, "备注", Input{Text: "内部测试"})
	visible, err := d.run("access", Input{Key: input.Key}, "")
	if err != nil || visible.(Ticket).Notes != nil {
		t.Fatal("private note")
	}
	check := Input{ID: ticket.ID, Version: ticket.Version}
	if _, err := d.run("view", check, "other"); err == nil {
		t.Fatal("poll disclosed ticket version")
	}
	if got, err := d.run("admin/view", check, "admin"); err != nil || got.(result)["Unchanged"] != true {
		t.Fatal("unchanged poll")
	}
	mutate(true, true, "回复", Input{Text: "公开答复"})
	got, err := d.run("view", check, ticket.ID)
	if err != nil || got.(Ticket).Notes != nil || len(got.(Ticket).Messages) != 1 {
		t.Fatal("customer should see only the public reply")
	}
	mutate(false, false, "确认到账", Input{})
	mutate(false, false, "申请", Input{Level: "加急处理", Amount: 1})
	mutate(false, true, "申请", Input{Level: "加急处理", Amount: 3990})
	mutate(false, false, "申请", Input{Level: "专业支持", Amount: 9990})
	now := time.Now()
	mutate(true, true, "报价", Input{Text: "排查路由问题并提供验证步骤", Due: now.Add(2 * time.Hour).Format(time.RFC3339), Expires: now.Add(time.Hour).Format(time.RFC3339)})
	mutate(false, true, "同意报价", Input{})
	mutate(false, true, "报告付款", Input{})
	if ticket.Orders[0].Received != 0 {
		t.Fatal("self reporting activated payment")
	}
	payment := Input{Reference: "test:0001", Paid: time.Now().Unix(), Amount: 3990}
	mutate(true, false, "确认到账", Input{Reference: "test:0001", Paid: time.Now().Unix(), Amount: 399})
	mutate(true, true, "确认到账", payment)
	mutate(true, false, "确认到账", payment)
	mutate(true, false, "归档", Input{})
	mutate(true, true, "交付", Input{Text: "已核对入口回退规则，已提供预览站验证步骤和后续问题处理方案。"})
	mutate(false, true, "申请退款", Input{Text: "测试退款"})
	mutate(true, false, "审核退款", Input{Amount: 4000})
	mutate(true, true, "审核退款", Input{Amount: 3990})
	mutate(true, false, "确认退款", payment)
	payment.Reference = "refund:0001"
	mutate(true, true, "确认退款", payment)
	mutate(true, false, "确认退款", payment)
	mutate(false, true, "已解决", Input{})
	if err = d.maintain(now.Add(92 * 24 * time.Hour)); err != nil {
		t.Fatal(err)
	}
	x, err := d.run("admin/view", Input{ID: ticket.ID}, "admin")
	if err != nil || x.(Ticket).Form.Contact != "" || x.(Ticket).Form.Problem != "" {
		t.Fatal("retention failed")
	}
	list, err := d.run("admin/list", Input{}, "admin")
	if err != nil || list.(result)["Refund"] != 3990 || list.(result)["Income"] != 3990 {
		t.Fatal("ledger mismatch")
	}
}
func TestDeskHTTP(t *testing.T) {
	d := newDesk(t)
	for _, tc := range []struct {
		host, path, origin string
		status             int
	}{
		{"feimao2005.com", "admin/list", "feimao2005.com", 404},
		{consoleHost, "admin/list", consoleHost, 403},
		{consoleHost, "admin/login", "unrelated.invalid", 403},
		{"feimao2005.com", "options", "feimao2005.com", 200},
		{"feimao2005.com", "create", "feimao2005.com", 400},
	} {
		b, _ := json.Marshal(map[string]string{})
		req := httptest.NewRequest("POST", fmt.Sprintf("https://%s%s%s", tc.host, prefix, tc.path), strings.NewReader(string(b)))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("X-Feimao", "studio")
		req.Header.Set("Origin", "https://"+tc.origin)
		w := httptest.NewRecorder()
		d.serve(w, req, tc.host)
		if w.Code != tc.status {
			t.Fatalf("%s: %d", tc.path, w.Code)
		}
	}
}

func TestCreateRateAndRetry(t *testing.T) {
	d := newDesk(t)
	opt := setup(t, d)
	opt.Weekly = 20
	if _, err := d.run("admin/settings", Input{Settings: opt}, "admin"); err != nil {
		t.Fatal(err)
	}
	submit := func(i Input, want int) {
		t.Helper()
		b, _ := json.Marshal(i)
		req := httptest.NewRequest("POST", "https://feimao2005.com"+prefix+"create", strings.NewReader(string(b)))
		req.Header.Set("Content-Type", "application/json")
		req.Header.Set("Origin", "https://feimao2005.com")
		req.Header.Set("X-Feimao", "studio")
		w := httptest.NewRecorder()
		d.serve(w, req, "feimao2005.com")
		if w.Code != want {
			t.Fatalf("expected %d got %d", want, w.Code)
		}
	}
	i := sample()
	validTitle := i.Form.Title
	i.Form.Title = "短标题    "
	for range 12 {
		submit(i, 400)
	}
	i.Form.Title = validTitle
	for range 12 {
		submit(i, 200)
	}
	for range 9 {
		submit(sample(), 200)
	}
	submit(sample(), 429)
	submit(i, 200)
	var count int
	if err := d.db.QueryRow("SELECT count(*) FROM tickets").Scan(&count); err != nil || count != 10 {
		t.Fatalf("expected 10 rows, got %d: %v", count, err)
	}
}
func TestSpecificFormErrors(t *testing.T) {
	for label, mutate := range map[string]func(*Form){
		"标题":   func(f *Form) { f.Title = "😃😃😃" },
		"问题描述": func(f *Form) { f.Problem = "过短" },
		"预期结果": func(f *Form) { f.Expected = " " },
		"同意":   func(f *Form) { f.Consent = "" },
		"联系方式": func(f *Form) { f.Contact = strings.Repeat("x", 101) },
	} {
		f := sample().Form
		mutate(&f)
		if err := validateForm(f); err == nil || !strings.Contains(err.Error(), label) {
			t.Errorf("%s: %v", label, err)
		}
	}
}

func TestReleaseWeeklySlot(t *testing.T) {
	d := newDesk(t)
	cfg := setup(t, d)
	cfg.Weekly = 1
	if _, err := d.run("admin/settings", Input{Settings: cfg}, "admin"); err != nil {
		t.Fatal(err)
	}
	v, err := d.run("create", sample(), "")
	if err != nil {
		t.Fatal(err)
	}
	first := v.(Ticket)
	if _, err = d.run("create", sample(), ""); err == nil {
		t.Fatal("quota not enforced")
	}
	v, err = d.run("admin/action", Input{ID: first.ID, Version: first.Version, Action: "回复", Text: "公开答复"}, "admin")
	if err != nil {
		t.Fatal(err)
	}
	before := v.(Ticket)
	action := Input{ID: first.ID, Version: before.Version, Action: "释放名额"}
	if _, err = d.run("action", action, first.ID); err == nil {
		t.Fatal("customer released quota")
	}
	v, err = d.run("admin/action", action, "admin")
	if err != nil {
		t.Fatal(err)
	}
	after := v.(Ticket)
	if !after.Released || after.Updated != before.Updated || after.State != before.State {
		t.Fatal("unexpected change")
	}
	action.Version = after.Version
	if _, err = d.run("admin/action", action, "admin"); err == nil {
		t.Fatal("duplicate release")
	}
	v, err = d.run("view", Input{ID: first.ID}, first.ID)
	if err != nil || v.(Ticket).Released || len(v.(Ticket).Messages) != 1 {
		t.Fatal("public ticket", err)
	}
	if _, err = d.run("action", Input{ID: first.ID, Version: after.Version, Action: "补充", Text: "继续交流"}, first.ID); err != nil {
		t.Fatal(err)
	}
	v, err = d.run("admin/list", Input{}, "admin")
	if err != nil || v.(result)["WeeklyUsed"] != 0 {
		t.Fatal("quota not restored", err)
	}
	if _, err = d.run("create", sample(), ""); err != nil {
		t.Fatal(err)
	}
	if _, err = d.run("create", sample(), ""); err == nil {
		t.Fatal("extra quota")
	}
	first.Created = weekStart(time.Now()) - 1
	if err = d.apply(nil, &first, action, true, cfg); err == nil {
		t.Fatal("prior week release")
	}
}
