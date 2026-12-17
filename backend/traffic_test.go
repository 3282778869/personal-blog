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
	hit := func(path, day string, at time.Time, status int) {
		w := httptest.NewRecorder()
		d.visit(w, Input{Path: path, LastDay: day}, at)
		if w.Code != status {
			t.Fatalf("%s status %d", path, w.Code)
		}
	}
	for _, p := range []string{"/console", "/tools?q=private", "/support#code", "/_nuxt", "/unknown"} {
		hit(p, "", now, 400)
	}
	hit("/", "", now.AddDate(0, 0, -8), 200)
	hit("/", "", now.Add(-2*time.Minute), 200)
	hit("/", "2026-12-15", now, 200)
	hit("/tools", "2026-12-16", now, 200)
	hit("/tools", "", now, 200)
	out, err := d.traffic(now)
	if err != nil || out.Total != 5 || out.Days[5].Views != 1 || out.Days[6].Views != 3 || out.Days[6].Browsers != 2 || out.Pages[0].Views != 2 || out.Latest != now.Unix() {
		t.Fatal(out, err)
	}
	for _, host := range []string{consoleHost, "www.feimao2005.com"} {
		w := httptest.NewRecorder()
		r := httptest.NewRequest("POST", "https://"+host+prefix+"admin/traffic", strings.NewReader("{}"))
		r.Header.Set("Origin", "https://"+host)
		r.Header.Set("X-Feimao", "studio")
		r.Header.Set("Content-Type", "application/json")
		d.serve(w, r, host)
		if w.Code != 403 && w.Code != 404 {
			t.Fatal("traffic visible without login")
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
