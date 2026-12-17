package main

import (
	"net/http"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"
	"testing/fstest"
)

func site(t *testing.T) http.Handler {
	t.Helper()
	h, err := handler(fstest.MapFS{
		"index.html":            {Data: []byte("home")},
		"console/index.html":    {Data: []byte("shell")},
		"build/host/index.html": {Data: []byte("stage")},
		"_nuxt/app.js":          {Data: []byte("script")},
		"studio-catalog.json":   {Data: []byte(`{"kinds":["个人博客"],"stages":[{"id":"host"},{"id":"deploy"}],"entries":[{"path":"/build/host","group":"路线","title":"Go 服务","text":"部署上线"}]}`)},
	})
	if err != nil {
		t.Fatal(err)
	}
	return h
}

func TestRoutes(t *testing.T) {
	h := site(t)
	for _, item := range []struct {
		path     string
		status   int
		contains string
	}{
		{"/", 200, "home"},
		{"/build/host?foo=bar", 200, "stage"},
		{"/_nuxt/app.js", 200, "script"},
		{"/healthz", 200, "true"},
		{"/api/v1/studio/search?q=" + url.QueryEscape("go 部署"), 200, "Go 服务"},
		{"/api/v1/studio/search?q=zzz", 200, "[]"},
		{"/api/v1/studio/search?q=" + strings.Repeat("a", 65), 400, "error"},
		{"/api/v1/studio/plan?start=deploy&kind=" + url.QueryEscape("个人博客"), 200, `"steps":[{"id":"deploy"`},
		{"/api/v1/studio/plan?start=unknown&kind=" + url.QueryEscape("个人博客"), 400, "error"},
		{"/api/v1/studio/plan?start=host&kind=unknown", 400, "error"},
		{"/projects", 302, "/cases"},
		{"/missing", 404, ""},
		{"/_nuxt/", 404, ""},
		{"/.env", 404, ""},
		{"/%2e%2e/index.html", 404, ""},
	} {
		w := httptest.NewRecorder()
		h.ServeHTTP(w, httptest.NewRequest("GET", item.path, nil))
		if w.Code != item.status || !strings.Contains(w.Body.String(), item.contains) {
			t.Errorf("%s: %d %s", item.path, w.Code, w.Body.String())
		}
	}
}

func TestRejectIncompleteRelease(t *testing.T) {
	_, err := handler(fstest.MapFS{"studio-catalog.json": {Data: []byte(`{"stages":[{"id":"a"}],"entries":[{"path":"/absent"}]}`)}})
	if err == nil {
		t.Fatal("accepted missing page")
	}
}

func TestConsolePages(t *testing.T) {
	t.Setenv("SUPPORT_DIR", "")
	h := supportHandler(site(t), fstest.MapFS{})
	for _, tc := range []struct {
		path   string
		status int
		target string
	}{
		{"/console", 302, "/console/tickets"},
		{"/console/tickets/FM-0123456789ABCD", 200, ""},
		{"/console/tickets/invalid", 404, ""},
	} {
		w := httptest.NewRecorder()
		h.ServeHTTP(w, httptest.NewRequest("GET", "https://"+consoleHost+tc.path, nil))
		if w.Code != tc.status || w.Header().Get("Location") != tc.target {
			t.Errorf("%s: %d %q", tc.path, w.Code, w.Header().Get("Location"))
		}
	}
}
