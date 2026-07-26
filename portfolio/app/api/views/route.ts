import { NextResponse } from "next/server";
import { kv } from "@vercel/kv";

/**
 * Real (genuine-interaction) view total for the visitor counter.
 *
 *   GET  /api/views  -> { real, mode }   read the shared total
 *   POST /api/views  -> { real, mode }   increment the shared total by 1
 *
 * "Shared" mode uses Vercel KV (Upstash Redis) so the count is global across
 * all visitors. It is enabled only when KV_REST_API_URL and KV_REST_API_TOKEN
 * are set (create a KV/Upstash store in the Vercel dashboard - see the README).
 * When they are not set, the route returns mode:"local" and the client keeps
 * its own per-browser count in localStorage, so nothing crashes.
 */

export const runtime = "nodejs";
// Always read fresh; never cache the count.
export const dynamic = "force-dynamic";

const KEY = "portfolio:views:real";

function kvConfigured(): boolean {
  return Boolean(
    process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN,
  );
}

export async function GET() {
  if (!kvConfigured()) {
    return NextResponse.json({ real: 0, mode: "local" });
  }
  try {
    const real = (await kv.get<number>(KEY)) ?? 0;
    return NextResponse.json({ real, mode: "kv" });
  } catch (err) {
    console.error("views GET (kv) failed:", err);
    return NextResponse.json({ real: 0, mode: "local" });
  }
}

export async function POST() {
  if (!kvConfigured()) {
    // Client handles the increment locally in this mode.
    return NextResponse.json({ real: null, mode: "local" });
  }
  try {
    const real = await kv.incr(KEY);
    return NextResponse.json({ real, mode: "kv" });
  } catch (err) {
    console.error("views POST (kv) failed:", err);
    return NextResponse.json({ real: null, mode: "local" });
  }
}
