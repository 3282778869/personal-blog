package main

import (
	"io/fs"
	"net/http"
	"regexp"
	"sort"
	"strings"
	"time"
)

var automated = regexp.MustCompile("(?i)bot|crawler|spider|slurp|bingpreview|lighthouse")

// Accept only routes built into this release. Never persist arbitrary URLs.
func publicPages(files fs.FS) map[string]bool {
	pages := map[string]bool{}
	fs.WalkDir(files, ".", func(name string, e fs.DirEntry, err error) error {
		if err != nil {
			return err
		}
		if e.IsDir() && (strings.HasPrefix(e.Name(), "_") || name == "console" || name == "support/tickets") {
			return fs.SkipDir
		}
		if !e.IsDir() && e.Name() == "index.html" {
			pages["/"+strings.TrimSuffix(strings.TrimSuffix(name, "index.html"), "/")] = true
		}
		return nil
	})
	return pages
}

func (d *desk) visit(w http.ResponseWriter, in Input, now time.Time) {
	if !d.pages[in.Path] {
		respond(w, 400, result{"error": "未知页面"})
		return
	}
	day := now.In(shanghai).Format(time.DateOnly)
	// The browser stores the last counted day, never a unique ID.
	first := in.LastDay != day && in.LastDay != "disabled"
	_, err := d.db.Exec(`INSERT INTO page_counts(day,path,views,browsers,latest) VALUES (?,?,1,?,?)
 ON CONFLICT(day,path) DO UPDATE SET views=views+1,browsers=browsers+excluded.browsers,latest=excluded.latest`, day, in.Path, first, now.Unix())
	if err != nil {
		respond(w, 503, result{"error": "统计暂时不可用"})
		return
	}
	respond(w, 200, result{"day": day})
}

func (d *desk) usage(w http.ResponseWriter, event string, now time.Time) {
	if !one(event, "home/build", "home/knowledge", "home/tools", "home/cases", "home/support", "home/workspace", "project", "empty-search") {
		respond(w, 400, result{"error": "未知操作"})
		return
	}
	_, err := d.db.Exec("INSERT INTO usage_counts VALUES(?,?,1) ON CONFLICT(day,event) DO UPDATE SET hits=hits+1", now.In(shanghai).Format(time.DateOnly), event)
	if err != nil {
		w.WriteHeader(503)
		return
	}
	w.WriteHeader(204)
}

type trafficDay struct {
	Day             string
	Views, Browsers int
}
type pageRank struct {
	Path  string
	Views int
}
type trafficReport struct {
	Usage         map[string]int
	Days          [7]trafficDay
	Pages         []pageRank
	Total, Latest int64
	Since         string
}

func (d *desk) traffic(now time.Time) (trafficReport, error) {
	out := trafficReport{Pages: []pageRank{}, Usage: map[string]int{}}
	now = now.In(shanghai)
	for i := range out.Days {
		out.Days[i].Day = now.AddDate(0, 0, i-6).Format(time.DateOnly)
	}
	err := d.db.QueryRow("SELECT COALESCE(SUM(views),0),COALESCE(MAX(latest),0),COALESCE(MIN(day),'') FROM page_counts").Scan(&out.Total, &out.Latest, &out.Since)
	if err != nil {
		return out, err
	}
	rows, err := d.db.Query("SELECT day,path,views,browsers FROM page_counts WHERE day BETWEEN ? AND ?", out.Days[0].Day, out.Days[6].Day)
	if err != nil {
		return out, err
	}
	defer rows.Close()
	counts := map[string]int{}
	for rows.Next() {
		var day, path string
		var views, browsers int
		if err := rows.Scan(&day, &path, &views, &browsers); err != nil {
			return out, err
		}
		for i, v := range out.Days {
			if v.Day == day {
				out.Days[i].Views += views
				out.Days[i].Browsers += browsers
				break
			}
		}
		counts[path] += views
	}
	for path, n := range counts {
		out.Pages = append(out.Pages, pageRank{path, n})
	}
	sort.Slice(out.Pages, func(i, j int) bool {
		a, b := out.Pages[i], out.Pages[j]
		if a.Views == b.Views {
			return a.Path < b.Path
		}
		return a.Views > b.Views
	})
	if len(out.Pages) > 10 {
		out.Pages = out.Pages[:10]
	}
	if err := rows.Err(); err != nil {
		return out, err
	}
	events, err := d.db.Query("SELECT event,SUM(hits) FROM usage_counts WHERE day BETWEEN ? AND ? GROUP BY event", out.Days[0].Day, out.Days[6].Day)
	if err != nil {
		return out, err
	}
	defer events.Close()
	for events.Next() {
		var key string
		var n int
		if err := events.Scan(&key, &n); err != nil {
			return out, err
		}
		out.Usage[key] = n
	}
	if err := events.Err(); err != nil {
		return out, err
	}
	var created, requested int
	start := time.Date(now.Year(), now.Month(), now.Day(), 0, 0, 0, 0, shanghai).AddDate(0, 0, -6)
	err = d.db.QueryRow("SELECT COUNT(CASE WHEN action='create' THEN 1 END),COUNT(CASE WHEN action='申请' THEN 1 END) FROM audit WHERE actor='user' AND stamp>=?", start.Unix()).Scan(&created, &requested)
	out.Usage["created"] = created
	out.Usage["requested"] = requested
	return out, err
}
