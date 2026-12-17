package main

import (
	"context"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"io/fs"
	"log"
	"net/http"
	"os"
	"os/signal"
	"path"
	"sort"
	"strings"
	"syscall"
	"time"
	"unicode/utf8"
)

type Entry struct {
	Group string `json:"group"`
	Title string `json:"title"`
	Text  string `json:"text"`
	Path  string `json:"path"`
}

type Stage struct {
	ID     string `json:"id"`
	Name   string `json:"name"`
	Check  string `json:"check"`
	Link   string `json:"link"`
	Action string `json:"action"`
}
type Catalog struct {
	Entries []Entry
	Stages  []Stage
	Kinds   []string
}

func respond(w http.ResponseWriter, status int, data any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}

func (c Catalog) search(w http.ResponseWriter, r *http.Request) {
	q := strings.ToLower(strings.TrimSpace(r.URL.Query().Get("q")))
	if q == "" || !utf8.ValidString(q) || utf8.RuneCountInString(q) > 64 {
		respond(w, 400, map[string]string{"error": "请输入 1 到 64 个字符"})
		return
	}
	terms := strings.Fields(q)
	results := []Entry{}
	for _, e := range c.Entries {
		text := strings.ToLower(e.Title + " " + e.Group + " " + e.Text)
		match := true
		for _, t := range terms {
			if !strings.Contains(text, t) {
				match = false
				break
			}
		}
		if match {
			results = append(results, e)
		}
	}
	sort.SliceStable(results, func(i, j int) bool {
		return strings.Contains(strings.ToLower(results[i].Title), q) && !strings.Contains(strings.ToLower(results[j].Title), q)
	})
	respond(w, 200, results)
}

var focus = map[string]string{
	"个人博客": "发布一篇带图片的文章，验证详情链接、移动阅读和搜索收录设置。",
	"工具网站": "用正常与错误输入各跑一次，检查结果复制、下载和隐私说明。",
	"企业官网": "从手机首页进入服务详情，核对联系方式和咨询入口。",
	"管理系统": "用两种角色核对菜单和操作权限，再检查更改能否撤销。",
	"其他项目": "从新访客视角走完最重要的一条路径，记录失败后的恢复办法。",
}

func (c Catalog) plan(w http.ResponseWriter, r *http.Request) {
	query := r.URL.Query()
	kind, start := query.Get("kind"), query.Get("start")
	goal, ok := focus[kind]
	if ok {
		for i, s := range c.Stages {
			if s.ID == start {
				respond(w, 200, map[string]any{"goal": goal, "steps": c.Stages[i:]})
				return
			}
		}
	}
	respond(w, 400, map[string]string{"error": "项目类型或起始阶段无效"})
}

func handler(files fs.FS) (http.Handler, error) {
	data, err := fs.ReadFile(files, "studio-catalog.json")
	if err != nil {
		return nil, err
	}
	var catalog Catalog
	if err = json.Unmarshal(data, &catalog); err != nil {
		return nil, err
	}
	if len(catalog.Entries) == 0 || len(catalog.Stages) == 0 {
		return nil, errors.New("empty catalog")
	}
	for _, kind := range catalog.Kinds {
		if focus[kind] == "" {
			return nil, fmt.Errorf("missing goal for %s", kind)
		}
	}
	for _, e := range catalog.Entries {
		if !strings.HasPrefix(e.Path, "/") || !fs.ValidPath(e.Path[1:]) {
			return nil, fmt.Errorf("invalid path %q", e.Path)
		}
		if _, err := fs.Stat(files, e.Path[1:]+"/index.html"); err != nil {
			return nil, err
		}
	}
	mux := http.NewServeMux()
	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, r *http.Request) { respond(w, 200, map[string]bool{"ok": true}) })
	mux.HandleFunc("GET /api/v1/studio/search", catalog.search)
	mux.HandleFunc("GET /api/v1/studio/plan", catalog.plan)
	mux.HandleFunc("GET /api/", func(w http.ResponseWriter, r *http.Request) {
		respond(w, 404, map[string]string{"error": "unknown API"})
	})
	for from, to := range map[string]string{"/development-process": "/knowledge/process", "/learning-guide/frontend": "/learning-guide/vue3", "/projects": "/cases", "/frontend-playbook": "/tools"} {
		code := 301
		if from == "/projects" || from == "/frontend-playbook" {
			code = 302
		}
		mux.Handle("GET "+from, http.RedirectHandler(to, code))
	}
	mux.HandleFunc("GET /", func(w http.ResponseWriter, r *http.Request) {
		name := strings.Trim(r.URL.Path, "/")
		if name == "" {
			name = "index.html"
		} else if path.Ext(name) == "" {
			name += "/index.html"
		}
		if !fs.ValidPath(name) || strings.HasPrefix(name, ".") || strings.Contains(name, "/.") || strings.Contains(name, "\\") {
			http.NotFound(w, r)
			return
		}
		f, err := files.Open(name)
		if err != nil {
			http.NotFound(w, r)
			return
		}
		defer f.Close()
		info, err := f.Stat()
		if err != nil || !info.Mode().IsRegular() {
			http.NotFound(w, r)
			return
		}
		reader, ok := f.(io.ReadSeeker)
		if !ok {
			http.Error(w, "unreadable asset", 500)
			return
		}
		w.Header().Set("Cache-Control", "no-cache")
		if strings.HasPrefix(name, "_nuxt/") {
			w.Header().Set("Cache-Control", "public, max-age=31536000, immutable")
		}
		http.ServeContent(w, r, name, info.ModTime(), reader)
	})
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("Referrer-Policy", "strict-origin-when-cross-origin")
		mux.ServeHTTP(w, r)
	}), nil
}

func main() {
	addr := flag.String("addr", "127.0.0.1:3000", "HTTP listen address")
	dir := flag.String("web", "public", "prerendered web root")
	flag.Parse()
	root, err := os.OpenRoot(*dir)
	if err != nil {
		log.Fatal(err)
	}
	defer root.Close()
	h, err := handler(root.FS())
	if err != nil {
		log.Fatal(err)
	}
	server := &http.Server{Addr: *addr, Handler: supportHandler(h, root.FS()), ReadHeaderTimeout: 5 * time.Second, ReadTimeout: 10 * time.Second, WriteTimeout: 30 * time.Second, IdleTimeout: 60 * time.Second, MaxHeaderBytes: 32768}
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()
	done := make(chan struct{})
	go func() {
		<-ctx.Done()
		deadline, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		if err := server.Shutdown(deadline); err != nil {
			log.Print(err)
		}
		close(done)
	}()
	log.Printf("Feimao listening on %s", *addr)
	if err := server.ListenAndServe(); !errors.Is(err, http.ErrServerClosed) {
		log.Fatal(err)
	}
	<-done
}
