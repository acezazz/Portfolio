"use client";

import { ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

type Calendar = { total: string; days: { date: string; level: number }[] };

export default function GithubActivity() {
  const [calendar, setCalendar] = useState<Calendar | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contributions", { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error("Calendar unavailable");
        return response.json();
      })
      .then(setCalendar)
      .catch(() => { if (!controller.signal.aborted) setFailed(true); });
    return () => controller.abort();
  }, []);

  const offset = calendar ? new Date(calendar.days[0].date).getUTCDay() : 0;
  return <div className="activity-content">
    <h2 className="activity-title">Development Activity</h2><p className="activity-description">A daily view of my public coding activity on GitHub.</p><a className="activity-profile" href="https://github.com/acezazz" target="_blank" rel="noopener noreferrer">View GitHub Profile <ExternalLink size={14} aria-hidden="true" /></a>
    <p aria-live="polite">{calendar ? <><strong>{calendar.total}</strong> contributions in the last year</> : failed ? "Contribution calendar temporarily unavailable." : "Loading contributions…"}</p>
    {calendar && <div className="activity-graph-scroll">
      <div className="contributions-grid" role="img" aria-label={calendar.total + " public contributions in the last year. Each square represents a day."}>
        {Array.from({ length: offset }, (_, i) => <span key={i} />)}
        {calendar.days.map(day => <span key={day.date} className={"contribution-day level-" + day.level} title={day.date + " · Activity level " + day.level + " of 4"} />)}
      </div>
    </div>}
  </div>;
}
