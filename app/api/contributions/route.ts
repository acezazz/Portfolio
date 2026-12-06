import { NextResponse } from "next/server";

export async function GET() {
  try {
    const response = await fetch("https://github.com/users/acezazz/contributions", { next: { revalidate: 3600 }, headers: { "User-Agent": "acezazz-portfolio" } });
    if (!response.ok) throw new Error("GitHub unavailable");
    const html = await response.text();
    const total = html.match(/id="js-contribution-activity-description"[^>]*>\s*([\d,]+)\s+contributions?/i)?.[1];
    const days = [...html.matchAll(/<td\b[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"[^>]*>/g)]
      .map((match) => ({ date: match[1], level: Number(match[2]) }))
      .sort((a, b) => a.date.localeCompare(b.date));
    if (!total || days.length < 1) throw new Error("Unexpected GitHub response");
    return NextResponse.json({ total, days });
  } catch {
    return NextResponse.json({ error: "Contributions unavailable" }, { status: 503 });
  }
}

