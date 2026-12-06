"use client";

import { useEffect, useState } from "react";

export default function VisitorCount() {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/visits", { method: "POST", signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((data: { visits: number } | null) => { if (data) setCount(data.visits); })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return count === null ? null : <span aria-label={`${count.toLocaleString()} visits`}>{count.toLocaleString()} VISITS</span>;
}
