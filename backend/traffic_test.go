package main

import (
	"net/http/httptest"
	"strings"
	"testing"
	"testing/fstest"
	"time"
)

func TestTraffic(t *testing.T) {
	d := newDesk(t)
	d.pages = publicPages(fstest.MapFS{"index.html": {}, "tools/index.html": {}, "console/index.html": {}, "_nuxt/index.html": {}})
	now := time.Date(2026, 12, 16, 0, 1, 0, 0, shanghai)
	hit := func(path, ip string, at time.Time, status int) {
		w := httptest.NewRecorder()
		d.visit(w, Input{Path: path}, ip, at)
		if w.Code != status {
			t.Fatalf("%s status %d", path, w.Code)
		}
	}
	for _, p := range []string{"/console", "/tools?q=private", "/support#code", "/_nuxt", "/unknown"} {
		hit(p, "", now, 400)
	}
	hit("/", "192.0.2.1", now.AddDate(0, 0, -8), 200)
	hit("/", "192.0.2.1", now.Add(-2*time.Minute), 200)
	hit("/", "::ffff:192.0.2.1", now, 200)
	hit("/tools", "192.0.2.1", now.Add(-time.Second), 200)
	hit("/tools", "2001:db8::1", now, 200)
	out, err := d.traffic(now)
	if err != nil || out.Total != 5 || out.Days[5].Views != 1 || out.Days[6].Views != 3 || out.Days[6].IPs != 2 || out.Pages[0].Views != 2 || out.Latest != now.Unix() {
		t.Fatal(out, err)
	}
	list, err := d.ipList("", 0, now)
	if err != nil {
		t.Fatal(err)
	}
	entries := list["Items"].([]visitor)
	if len(entries) != 2 || entries[0].Latest != now.Unix() || entries[1].Latest != now.Unix() || out.Days[5].IPs != 1 {
		t.Fatal("incorrect daily IP details")
	}
	var raw []byte
	if err = d.db.QueryRow("SELECT address FROM daily_ips WHERE day=?", out.Days[5].Day).Scan(&raw); err != nil || strings.Contains(string(raw), "192.0.2.1") {
		t.Fatal("address storage", err)
	}
	if _, err = d.ipList(out.Days[5].Day, 0, now.AddDate(0, 0, 6)); err == nil {
		t.Fatal("expired day exposed")
	}
	if err = d.maintain(now.AddDate(0, 0, 6)); err != nil {
		t.Fatal(err)
	}
	var left, hits int
	if err = d.db.QueryRow("SELECT count(*) FROM daily_ips").Scan(&left); err != nil || left != 2 {
		t.Fatal("retention", left, err)
	}
	if err = d.db.QueryRow("SELECT SUM(hits) FROM usage_counts WHERE event='unique-ip'").Scan(&hits); err != nil || hits != 4 {
		t.Fatal("lost aggregates", err)
	}
	for _, endpoint := range []string{"admin/traffic", "admin/ips"} {
		for _, host := range []string{consoleHost, "www.feimao2005.com"} {
			w := httptest.NewRecorder()
			r := httptest.NewRequest("POST", "https://"+host+prefix+endpoint, strings.NewReader("{}"))
			r.Header.Set("Origin", "https://"+host)
			r.Header.Set("X-Feimao", "studio")
			r.Header.Set("Content-Type", "application/json")
			d.serve(w, r, host)
			if w.Code != 403 && w.Code != 404 {
				t.Fatal("traffic visible without login")
			}
		}
	}

}
func TestAggregateUsage(t *testing.T) {
	d := newDesk(t)
	now := time.Now()
	for _, event := range []string{"home/build", "home/build", "private query"} {
		w := httptest.NewRecorder()
		d.usage(w, event, now)
		if (event == "home/build") != (w.Code == 204) {
			t.Fatal(w.Code)
		}
	}
	data, err := d.traffic(now)
	if err != nil || data.Usage["home/build"] != 2 || data.Total != 0 || len(data.Usage) != 3 {
		t.Fatal(data, err)
	}
}
