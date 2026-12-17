package main

import (
	"database/sql"
	"log"
	"time"
)

// Keep the financial history separately from contact details and troubleshooting text.
func (d *desk) maintain(now time.Time) error {
	d.mu.Lock()
	defer d.mu.Unlock()
	tx, err := d.db.Begin()
	if err != nil {
		return err
	}
	defer tx.Rollback()
	if _, err = tx.Exec("DELETE FROM daily_ips WHERE day < ?", firstIPDay(now)); err != nil {
		return err
	}
	var changes []Ticket
	err = d.all(tx, func(t Ticket) {
		edited := false
		for i := range t.Orders {
			o := &t.Orders[i]
			if o.Status == "待确认" && !date(o.Expires).After(now) {
				o.Status = "已过期"
				edited = true
			}
		}
		if one(t.State, "已解决", "已撤回", "已归档") {
			age := now.Sub(time.Unix(t.Updated, 0))
			if age >= 30*24*time.Hour && t.Form.Contact != "" {
				t.Form.Contact = ""
				edited = true
			}
			if age >= 90*24*time.Hour {
				t.Form = Form{Title: "咨询内容已清理", Consent: t.Form.Consent}
				t.Messages = nil
				t.Notes = nil
				t.State = "已清理"
				edited = true
				for i := range t.Orders {
					t.Orders[i].Reason = ""
				}
			}
		}
		if edited {
			changes = append(changes, t)
		}
	})
	if err != nil {
		return err
	}
	for _, t := range changes {
		t.Version++
		if _, err = tx.Exec("UPDATE tickets SET data=? WHERE id=?", d.seal(t.ID, t), t.ID); err != nil {
			return err
		}
		if err = d.audit(tx, "system", "到期处理", t.ID, nil); err != nil {
			return err
		}
	}
	return tx.Commit()
}

func (d *desk) startMaintenance() {
	for {
		if err := d.maintain(time.Now()); err != nil && err != sql.ErrTxDone {
			log.Print("support maintenance failed")
		}
		time.Sleep(time.Hour)
	}
}
