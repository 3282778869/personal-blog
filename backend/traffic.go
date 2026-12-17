package main

import (
	"crypto/hmac"
	"crypto/sha256"
	"io/fs"
	"net"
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

func firstIPDay(now time.Time) string {
	return now.In(shanghai).AddDate(0, 0, -6).Format(time.DateOnly)
}

func (d *desk) visit(w http.ResponseWriter, in Input, ip string, now time.Time) {
	addr := net.ParseIP(ip)
	if !d.pages[in.Path] || addr == nil {
		respond(w, 400, result{"error": "无效访问"})
		return
	}
	if err := d.countVisit(in.Path, addr.String(), now); err != nil {
		w.WriteHeader(503)
		return
	}
	respond(w, 200, result{"day": now.In(shanghai).Format(time.DateOnly)})
}

func (d *desk) countVisit(path, ip string, now time.Time) error {
	day := now.In(shanghai).Format(time.DateOnly)
	mac := hmac.New(sha256.New, d.ipKey[:])
	mac.Write([]byte(day + "|" + ip))
	tag := mac.Sum(nil)
	tx, err := d.db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()
	// Never store an IP-to-page association. The keyed tag changes every day.
	row, err := tx.Exec("INSERT INTO daily_ips VALUES(?,?,?,?) ON CONFLICT(day,tag) DO NOTHING", day, tag, d.seal(day+string(tag), ip), now.Unix())
	if err != nil {
		return err
	}
	first, err := row.RowsAffected()
	if err != nil {
		return err
	}
	if first == 0 {
		_, err = tx.Exec("UPDATE daily_ips SET latest=MAX(latest,?) WHERE day=? AND tag=?", now.Unix(), day, tag)
	} else {
		_, err = tx.Exec("INSERT INTO usage_counts VALUES(?,'unique-ip',1) ON CONFLICT(day,event) DO UPDATE SET hits=hits+1", day)
	}
	if err != nil {
		return err
	}
	_, err = tx.Exec(`INSERT INTO page_counts(day,path,views,browsers,latest) VALUES (?,?,1,0,?)
 ON CONFLICT(day,path) DO UPDATE SET views=views+1,latest=MAX(latest,excluded.latest)`, day, path, now.Unix())
	if err != nil {
		return err
	}
	return tx.Commit()
}

type visitor struct {
	IP     string
	Latest int64
}

func (d *desk) ipList(day string, offset int, now time.Time) (result, error) {
	today := now.In(shanghai).Format(time.DateOnly)
	if day == "" {
		day = today
	}
	if _, err := time.Parse(time.DateOnly, day); err != nil || day < firstIPDay(now) || day > today || offset < 0 {
		return nil, reject("日期或页码无效")
	}
	rows, err := d.db.Query("SELECT tag,address,latest FROM daily_ips WHERE day=? ORDER BY latest DESC,tag LIMIT 51 OFFSET ?", day, offset)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	entries := []visitor{}
	for rows.Next() {
		var tag, blob []byte
		var item visitor
		if err := rows.Scan(&tag, &blob, &item.Latest); err != nil {
			return nil, err
		}
		if err := d.read(day+string(tag), blob, &item.IP); err != nil {
			return nil, err
		}
		entries = append(entries, item)
	}
	return result{"Day": day, "More": len(entries) > 50, "Items": entries[:min(50, len(entries))]}, rows.Err()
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
	Day        string
	Views, IPs int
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
	rows, err := d.db.Query("SELECT day,path,views FROM page_counts WHERE day BETWEEN ? AND ?", out.Days[0].Day, out.Days[6].Day)
	if err != nil {
		return out, err
	}
	defer rows.Close()
	counts := map[string]int{}
	for rows.Next() {
		var day, path string
		var views int
		if err := rows.Scan(&day, &path, &views); err != nil {
			return out, err
		}
		for i, v := range out.Days {
			if v.Day == day {
				out.Days[i].Views += views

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
	events, err := d.db.Query("SELECT day,event,hits FROM usage_counts WHERE day BETWEEN ? AND ?", out.Days[0].Day, out.Days[6].Day)
	if err != nil {
		return out, err
	}
	defer events.Close()
	for events.Next() {
		var day, key string
		var n int
		if err := events.Scan(&day, &key, &n); err != nil {
			return out, err
		}
		if key == "unique-ip" {
			for i, v := range out.Days {
				if v.Day == day {
					out.Days[i].IPs = n
					break
				}
			}
		} else {
			out.Usage[key] += n
		}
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
