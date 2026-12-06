import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return NextResponse.json({ error: "Counter not configured" }, { status: 503 });

  const origin = request.headers.get("origin");
  if (origin && origin !== request.nextUrl.origin) return NextResponse.json({ error: "Invalid origin" }, { status: 403 });

  try {
    const response = await fetch(`${url.replace(/\/$/, "")}/rest/v1/rpc/portfolio_visit`, {
      method: "POST",
      headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ record_visit: !request.cookies.has("portfolio_visit") }),
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Counter unavailable");
    const visits: unknown = await response.json();
    if (typeof visits !== "number" || !Number.isSafeInteger(visits) || visits < 0) throw new Error("Invalid counter");
    const result = NextResponse.json({ visits }, { headers: { "Cache-Control": "no-store" } });
    result.cookies.set("portfolio_visit", "1", { httpOnly: true, sameSite: "lax", secure: request.nextUrl.protocol === "https:", maxAge: 86400, path: "/" });
    return result;
  } catch {
    return NextResponse.json({ error: "Counter unavailable" }, { status: 503 });
  }
}
