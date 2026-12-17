package main

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"database/sql"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"io/fs"
	"log"
	"net"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"sync"
	"time"
	"unicode/utf8"

	_ "modernc.org/sqlite"
)

var customerTicketPage = regexp.MustCompile(`^/support/tickets/FM-[A-F0-9]{14}/?$`)
var consolePage = regexp.MustCompile(`^/console/(tickets(/FM-[A-F0-9]{14})?|traffic|settings|logs)/?$`)

const consoleHost = "console.feimao2005.com"
const prefix = "/api/v1/support/"
const consent = "support-1"
const schema = `
CREATE TABLE IF NOT EXISTS tickets(id TEXT PRIMARY KEY, proof TEXT UNIQUE NOT NULL, fingerprint TEXT NOT NULL, data BLOB NOT NULL, created INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS config(id INTEGER PRIMARY KEY, data BLOB NOT NULL);
CREATE TABLE IF NOT EXISTS audit(seq INTEGER PRIMARY KEY, stamp INTEGER, actor TEXT, action TEXT, ticket TEXT, detail BLOB);
CREATE TABLE IF NOT EXISTS ledger(reference TEXT PRIMARY KEY, ticket TEXT, cents INTEGER, stamp INTEGER);
CREATE TABLE IF NOT EXISTS daily_ips(day TEXT NOT NULL, tag BLOB NOT NULL, address BLOB NOT NULL, latest INTEGER NOT NULL, PRIMARY KEY(day,tag));
CREATE INDEX IF NOT EXISTS ip_latest ON daily_ips(day,latest DESC);
CREATE UNIQUE INDEX IF NOT EXISTS quota_release ON audit(ticket) WHERE actor='admin' AND action='释放名额';
CREATE TABLE IF NOT EXISTS usage_counts(day TEXT, event TEXT, hits INTEGER NOT NULL, PRIMARY KEY(day,event));
CREATE TABLE IF NOT EXISTS page_counts(day TEXT, path TEXT, views INTEGER NOT NULL, browsers INTEGER NOT NULL, latest INTEGER NOT NULL, PRIMARY KEY(day,path));
PRAGMA user_version=1;`

type Options struct {
	Version, Fast, Pro, Weekly, Daily int
	Mode, Until, Notice, Terms        string
	Billing                           bool
}
type Form struct {
	Alias, Kind, Stage, Tool, Category, Title, Problem, Expected, Stack, Tried, Contact, Consent string
	Done                                                                                         []string
}
type Message struct {
	At         int64
	From, Text string
}
type Order struct {
	Level, Status, Scope, Terms, Expires, Due, Reason, RefundStatus string
	Price, Received, Refunded, Pending                              int
	Created, Paid, Delivered                                        int64
}
type Ticket struct {
	Released         bool `json:",omitempty"`
	ID               string
	Version          int
	Created, Updated int64
	State            string
	Form             Form
	Messages, Notes  []Message
	Orders           []Order
}
type Input struct {
	Day                                                   string
	Offset                                                int
	Path, LastDay                                         string
	ID, Key, Action, Text, Level, Due, Expires, Reference string
	Version, Amount                                       int
	Paid                                                  int64
	Form                                                  Form
	Settings                                              Options
}
type session struct {
	owner string
	until time.Time
}
type counter struct {
	n     int
	until time.Time
}
type desk struct {
	ipKey    [32]byte
	pages    map[string]bool
	db       *sql.DB
	box      cipher.AEAD
	admin    string
	local    bool
	mu       sync.Mutex
	sessions map[string]session
	limits   map[string]counter
}
type result map[string]any
type problem struct {
	status  int
	message string
}

func (p problem) Error() string { return p.message }
func reject(s string) error     { return problem{400, s} }

var forbidden = problem{403, "凭据无效或会话已过期，请重新登录或查单"}
var conflict = problem{409, "记录已更新，请刷新并核对后重试"}
var shanghai = time.FixedZone("CST", 8*3600)
var keyPattern = regexp.MustCompile("^[a-f0-9]{64}$")
var sensitive = regexp.MustCompile(`(?i)(-----BEGIN [A-Z ]*PRIVATE KEY|bearer\s+\S{10,}|(password|密码|secret|api[_-]?key|access[_-]?token|验证码)\s*[:：=]\s*\S+)`)

func digest(s string) string { return fmt.Sprintf("%x", sha256.Sum256([]byte(s))) }
func token(n int) string {
	b := make([]byte, n)
	if _, err := rand.Read(b); err != nil {
		panic(err)
	}
	return hex.EncodeToString(b)
}
func valid(s string, min, max int) bool {
	n := utf8.RuneCountInString(strings.TrimSpace(s))
	return n >= min && utf8.RuneCountInString(s) <= max && !strings.ContainsRune(s, 0)
}
func one(s string, values ...string) bool {
	for _, v := range values {
		if s == v {
			return true
		}
	}
	return false
}

func openDesk(dir, key, admin string, local bool) (*desk, error) {
	raw, err := hex.DecodeString(key)
	if err != nil || len(raw) != 32 || !keyPattern.MatchString(admin) {
		return nil, errors.New("missing support credentials")
	}
	block, err := aes.NewCipher(raw)
	if err != nil {
		return nil, err
	}
	box, err := cipher.NewGCMWithRandomNonce(block)
	if err != nil {
		return nil, err
	}
	db, err := sql.Open("sqlite", filepath.Join(dir, "support.db")+"?_pragma=busy_timeout(3000)&_pragma=journal_mode(WAL)&_pragma=synchronous(FULL)")
	if err != nil {
		return nil, err
	}
	db.SetMaxOpenConns(1)
	d := &desk{ipKey: sha256.Sum256(append([]byte("daily-ip-v1:"), raw...)), db: db, box: box, admin: admin, local: local, sessions: map[string]session{}, limits: map[string]counter{}}
	if _, err = db.Exec(schema); err != nil {
		db.Close()
		return nil, err
	}
	initial := Options{Version: 1, Fast: 3990, Pro: 9990, Mode: "暂停接单", Weekly: 4, Daily: 1}
	_, err = db.Exec("INSERT OR IGNORE INTO config VALUES(1,?)", d.seal("settings", initial))
	if err == nil {
		var b []byte
		err = db.QueryRow("SELECT data FROM config WHERE id=1").Scan(&b)
		if err == nil {
			err = d.read("settings", b, &initial)
		}
	}
	if err != nil {
		db.Close()
		return nil, err
	}
	return d, nil
}
func (d *desk) seal(id string, v any) []byte {
	raw, err := json.Marshal(v)
	if err != nil {
		panic(err)
	}
	return d.box.Seal(nil, nil, raw, []byte(id))
}
func (d *desk) read(id string, b []byte, v any) error {
	raw, err := d.box.Open(nil, nil, b, []byte(id))
	if err != nil {
		return err
	}
	return json.Unmarshal(raw, v)
}
func supportHandler(site http.Handler, files fs.FS) http.Handler {
	var d *desk
	if dir := os.Getenv("SUPPORT_DIR"); dir != "" {
		var err error
		d, err = openDesk(dir, os.Getenv("SUPPORT_KEY"), os.Getenv("CONSOLE_HASH"), os.Getenv("SUPPORT_LOCAL") == "1")
		if err != nil {
			log.Printf("support unavailable: %v", err)
		} else {
			d.pages = publicPages(files)
			go d.startMaintenance()
		}
	}
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		host := strings.Split(r.Host, ":")[0]
		if r.URL.Path == "/readyz/support" {
			w.Header().Set("Cache-Control", "no-store")
			if d == nil || d.db.PingContext(r.Context()) != nil {
				respond(w, 503, result{"ok": false})
				return
			}
			respond(w, 200, result{"ok": true})
			return
		}
		if customerTicketPage.MatchString(r.URL.Path) {
			r = r.Clone(r.Context())
			r.URL.Path = "/support/tickets"
			w.Header().Set("Referrer-Policy", "no-referrer")
		}
		if r.URL.Path == "/console" || strings.HasPrefix(r.URL.Path, "/console/") {
			if host != consoleHost && !one(host, "localhost", "127.0.0.1") {
				http.Redirect(w, r, "https://"+consoleHost+r.URL.EscapedPath(), http.StatusFound)
				return
			}
			if r.URL.Path == "/console" || r.URL.Path == "/console/" {
				http.Redirect(w, r, "/console/tickets", http.StatusFound)
				return
			}
			// The static shell contains no ticket data. The authenticated client loads it by ID.
			if consolePage.MatchString(r.URL.Path) {
				r = r.Clone(r.Context())
				r.URL.Path = "/console"
			}
		}
		if strings.HasPrefix(r.URL.Path, prefix) {
			w.Header().Set("Cache-Control", "no-store")
			w.Header().Set("X-Content-Type-Options", "nosniff")
			if d == nil {
				respond(w, 503, result{"error": "技术支持暂时不可用，原项目不受影响"})
				return
			}
			d.serve(w, r, host)
			return
		}
		if strings.HasPrefix(r.URL.Path, "/support") || strings.HasPrefix(r.URL.Path, "/console") || host == consoleHost {
			w.Header().Set("X-Robots-Tag", "noindex, nofollow")
			w.Header().Set("X-Frame-Options", "DENY")
			w.Header().Set("Content-Security-Policy", "frame-ancestors 'none'; object-src 'none'; base-uri 'self'")
		}
		site.ServeHTTP(w, r)
	})
}
func (d *desk) allow(key string, max int, period time.Duration) bool {
	now := time.Now()
	c := d.limits[key]
	if now.After(c.until) {
		c = counter{0, now.Add(period)}
	}
	c.n++
	d.limits[key] = c
	if len(d.limits) > 3000 {
		for k, x := range d.limits {
			if now.After(x.until) {
				delete(d.limits, k)
			}
		}
	}
	return c.n <= max
}
func (d *desk) serve(w http.ResponseWriter, r *http.Request, host string) {
	cmd := strings.TrimPrefix(r.URL.Path, prefix)
	admin := strings.HasPrefix(cmd, "admin/")
	local := d.local && one(host, "127.0.0.1", "localhost")
	if !local && ((admin && host != consoleHost) || (!admin && !one(host, "feimao2005.com", "www.feimao2005.com"))) {
		http.NotFound(w, r)
		return
	}
	if r.Method != "POST" || r.Header.Get("Origin") != map[bool]string{true: "http://", false: "https://"}[local]+r.Host || r.Header.Get("Content-Type") != "application/json" || r.Header.Get("X-Feimao") != "studio" {
		respond(w, 403, result{"error": "请求来源无效"})
		return
	}
	var in Input
	decoder := json.NewDecoder(http.MaxBytesReader(w, r.Body, 32768))
	decoder.DisallowUnknownFields()
	if decoder.Decode(&in) != nil || decoder.Decode(new(any)) != io.EOF {
		respond(w, 400, result{"error": "请检查填写内容与长度"})
		return
	}
	ip, _, _ := net.SplitHostPort(r.RemoteAddr)
	if net.ParseIP(ip).IsLoopback() && net.ParseIP(r.Header.Get("X-Real-IP")) != nil {
		ip = r.Header.Get("X-Real-IP")
	}
	d.mu.Lock()
	defer d.mu.Unlock()
	if cmd == "visit" || cmd == "usage" {
		if !d.allow("visit"+ip, 100, time.Minute) || automated.MatchString(r.UserAgent()) || r.Header.Get("DNT") == "1" {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		if cmd == "usage" {
			d.usage(w, in.Action, time.Now())
			return
		}
		d.visit(w, in, ip, time.Now())
		return
	}
	if !d.allow("all"+ip, 180, time.Minute) || (one(cmd, "access", "admin/login") && !d.allow(cmd+ip, 12, 10*time.Minute)) {
		respond(w, 429, result{"error": "操作过于频繁，请稍后再试"})
		return
	}
	name := "fm_ticket"
	if admin {
		name = "fm_console"
	}
	if !local {
		name = "__Host-" + name
	}
	cookie, _ := r.Cookie(name)
	var owner string
	if cookie != nil {
		s := d.sessions[cookie.Value]
		if time.Now().Before(s.until) {
			owner = s.owner
		}
	}
	login := func(id string) {
		if cookie != nil {
			delete(d.sessions, cookie.Value)
		}
		for k, v := range d.sessions {
			if time.Now().After(v.until) {
				delete(d.sessions, k)
			}
		}
		value := token(32)
		age := 3600
		if id == "" {
			age = -1
		} else {
			d.sessions[value] = session{id, time.Now().Add(time.Hour)}
		}
		http.SetCookie(w, &http.Cookie{Name: name, Value: value, MaxAge: age, Path: "/", HttpOnly: true, Secure: !local, SameSite: http.SameSiteStrictMode})
	}
	if cmd == "admin/login" {
		if subtle.ConstantTimeCompare([]byte(digest(in.Key)), []byte(d.admin)) != 1 {
			respond(w, 403, result{"error": "登录凭据错误"})
			return
		}
		login("admin")
		respond(w, 200, result{"ok": true})
		return
	}
	if cmd == "admin/logout" || cmd == "logout" {
		login("")
		respond(w, 200, result{"ok": true})
		return
	}
	if admin && owner != "admin" {
		respond(w, 403, result{"error": forbidden.message})
		return
	}
	if cmd == "admin/ips" {
		list, err := d.ipList(in.Day, in.Offset, time.Now())
		if err != nil {
			var p problem
			if !errors.As(err, &p) {
				p = problem{503, "IP 明细暂时不可用"}
			}
			respond(w, p.status, result{"error": p.message})
			return
		}
		respond(w, 200, list)
		return
	}
	if cmd == "admin/traffic" {
		report, err := d.traffic(time.Now())
		if err != nil {
			respond(w, 503, result{"error": "访问统计暂时不可用"})
			return
		}
		respond(w, 200, report)
		return
	}
	data, err := d.runFrom(cmd, in, owner, ip)
	if err != nil {
		var p problem
		if !errors.As(err, &p) {
			log.Print("support storage operation failed")
			p = problem{503, "保存暂时不可用，请保留输入稍后再试"}
		}
		respond(w, p.status, result{"error": p.message})
		return
	}
	if cmd == "create" || cmd == "access" {
		login(data.(Ticket).ID)
	}
	respond(w, 200, data)
}

func (d *desk) run(cmd string, in Input, owner string) (any, error) {
	return d.runFrom(cmd, in, owner, "")
}

// The caller holds d.mu through the transaction and the per-IP counter update.
func (d *desk) runFrom(cmd string, in Input, owner, ip string) (any, error) {
	tx, err := d.db.Begin()
	if err != nil {
		return nil, err
	}
	defer tx.Rollback()
	var opts Options
	var raw []byte
	if err = tx.QueryRow("SELECT data FROM config WHERE id=1").Scan(&raw); err != nil {
		return nil, err
	}
	if err = d.read("settings", raw, &opts); err != nil {
		return nil, err
	}
	if cmd == "options" {
		return opts, nil
	}
	admin := owner == "admin" && strings.HasPrefix(cmd, "admin/")
	if cmd == "admin/list" && admin {
		return d.list(tx, opts)
	}
	if cmd == "admin/settings" && admin {
		o := in.Settings
		if o.Version != opts.Version {
			return nil, conflict
		}
		if !one(o.Mode, "开放接单", "当前繁忙", "休息中", "暂停接单") || o.Fast < 1 || o.Pro <= o.Fast || o.Pro > 1000000 || o.Weekly < 1 || o.Weekly > 500 || o.Daily < 1 || o.Daily > 50 || !valid(o.Notice, 0, 400) || !valid(o.Terms, 0, 2000) {
			return nil, reject("请检查价格、容量与接单状态")
		}
		if o.Mode == "开放接单" && (!date(o.Until).After(time.Now()) || date(o.Until).After(time.Now().Add(31*24*time.Hour))) {
			return nil, reject("请设定未来 31 天内的付费申请截止时间")
		}
		if o.Billing && !valid(o.Terms, 20, 2000) {
			return nil, reject("启用报价前请填写完整服务、退款和联系条款")
		}
		o.Version++
		if _, err = tx.Exec("UPDATE config SET data=? WHERE id=1", d.seal("settings", o)); err != nil {
			return nil, err
		}
		if err = d.audit(tx, "admin", "settings", "", o); err != nil {
			return nil, err
		}
		return o, tx.Commit()
	}
	var t Ticket
	if cmd == "create" {
		if !keyPattern.MatchString(in.Key) {
			return nil, reject("缺少查询凭据")
		}
		proof := digest(in.Key)
		b, _ := json.Marshal(in.Form)
		fp := digest(string(b))
		var old string
		err = tx.QueryRow("SELECT id,data,fingerprint FROM tickets WHERE proof=?", proof).Scan(&t.ID, &raw, &old)
		if err == nil {
			if old != fp {
				return nil, conflict
			}
			if err = d.read(t.ID, raw, &t); err != nil {
				return nil, err
			}
			return public(t), nil
		}
		if !errors.Is(err, sql.ErrNoRows) {
			return nil, err
		}
		if !one(opts.Mode, "开放接单", "当前繁忙") {
			return nil, reject("暂停接收新工单，历史工单仍可查询")
		}
		if err = validateForm(in.Form); err != nil {
			return nil, err
		}
		now := time.Now().In(shanghai)
		limitKey := "new" + ip
		if c := d.limits[limitKey]; c.n >= 10 && !now.After(c.until) {
			return nil, problem{429, "本小时已成功提交 10 张工单，请于北京时间 " + c.until.In(shanghai).Format("15:04:05") + " 后再试"}
		}
		count, err := weeklyUsed(tx, weekStart(now))
		if err != nil {
			return nil, err
		}
		if count >= opts.Weekly {
			return nil, reject("本周名额已满，请下周再试")
		}
		t = Ticket{ID: "FM-" + strings.ToUpper(token(7)), Version: 1, Created: now.Unix(), Updated: now.Unix(), Form: in.Form, State: "待受理"}
		_, err = tx.Exec("INSERT INTO tickets VALUES(?,?,?,?,?)", t.ID, proof, fp, d.seal(t.ID, t), t.Created)
		if err != nil {
			return nil, err
		}
		if err = d.audit(tx, "user", "create", t.ID, nil); err != nil {
			return nil, err
		}
		if err = tx.Commit(); err != nil {
			return nil, err
		}
		d.allow(limitKey, 10, time.Hour)
		return public(t), nil
	}
	if cmd == "access" {
		if !keyPattern.MatchString(in.Key) {
			return nil, forbidden
		}
		err = tx.QueryRow("SELECT id,data FROM tickets WHERE proof=?", digest(in.Key)).Scan(&t.ID, &raw)
		if errors.Is(err, sql.ErrNoRows) {
			return nil, forbidden
		}
		if err != nil {
			return nil, err
		}
		if err = d.read(t.ID, raw, &t); err != nil {
			return nil, err
		}
		return public(t), nil
	}
	if !admin && (owner == "" || owner != in.ID) {
		return nil, forbidden
	}
	err = tx.QueryRow("SELECT data FROM tickets WHERE id=?", in.ID).Scan(&raw)
	if errors.Is(err, sql.ErrNoRows) {
		if admin && cmd == "admin/view" {
			return nil, problem{404, "工单不存在，请核对编号"}
		}
		return nil, forbidden
	}
	if err != nil {
		return nil, err
	}
	if err = d.read(in.ID, raw, &t); err != nil {
		return nil, err
	}
	// Poll only after checking ownership. Unchanged views need no payload or audit entry.
	if (cmd == "view" || admin && cmd == "admin/view") && in.Version == t.Version {
		return result{"Unchanged": true}, nil
	}
	if cmd == "view" {
		return public(t), nil
	}
	if cmd == "admin/view" && admin {
		if err = d.audit(tx, "admin", "view", t.ID, nil); err != nil {
			return nil, err
		}
		return t, tx.Commit()
	}
	if !one(cmd, "action", "admin/action") {
		return nil, reject("无效操作")
	}
	if t.Version != in.Version {
		return nil, conflict
	}
	actor := "user"
	if admin {
		actor = "admin"
	}
	if err = d.apply(tx, &t, in, admin, opts); err != nil {
		return nil, err
	}
	if in.Action != "释放名额" {
		t.Updated = time.Now().Unix()
	}
	t.Version++
	if _, err = tx.Exec("UPDATE tickets SET data=? WHERE id=?", d.seal(t.ID, t), t.ID); err != nil {
		return nil, err
	}
	if err = d.audit(tx, actor, in.Action, t.ID, result{"amount": in.Amount, "version": t.Version}); err != nil {
		return nil, err
	}
	if !admin {
		t = public(t)
	}
	return t, tx.Commit()
}
func public(t Ticket) Ticket { t.Released = false; t.Notes = nil; t.Form.Contact = ""; return t }
func (d *desk) audit(tx *sql.Tx, actor, action, id string, detail any) error {
	_, err := tx.Exec("INSERT INTO audit(stamp,actor,action,ticket,detail) VALUES(?,?,?,?,?)", time.Now().Unix(), actor, action, id, d.seal("audit", detail))
	return err
}
