import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const base = process.env.CAREER_ENGINE_URL || "http://localhost:8765";
  const body = await req.text();
  try {
    const res = await fetch(`${base.replace(/\/$/, "")}/consult`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.CAREER_API_KEY
          ? { "X-API-Key": process.env.CAREER_API_KEY }
          : {}),
      },
      body,
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      { error: "engine_unavailable" },
      { status: 503 }
    );
  }
}
