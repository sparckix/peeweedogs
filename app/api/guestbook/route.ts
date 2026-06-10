import { getRedis, clientIp, dayKey, bump } from "../../../lib/redis";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const KEY = "guestbook";
const MAX_KEEP = 200; // trim list to most-recent N
const READ_N = 60; // how many to return

type Entry = { name: string; msg: string; ts: number };

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json", "cache-control": "no-store" },
  });
}

function clean(s: unknown, max: number): string {
  const str = String(s ?? "");
  let out = "";
  for (const ch of str) {
    const code = ch.codePointAt(0) || 0;
    // drop ASCII control chars (0-31) and DEL (127)
    out += code < 32 || code === 127 ? " " : ch;
  }
  return out.replace(/\s+/g, " ").trim().slice(0, max);
}

function normalize(raw: any): Entry | null {
  let e = raw;
  if (typeof raw === "string") {
    try {
      e = JSON.parse(raw);
    } catch {
      return null;
    }
  }
  if (!e || typeof e.msg !== "string") return null;
  return {
    name: typeof e.name === "string" ? e.name : "Anonymous Wiener",
    msg: e.msg,
    ts: typeof e.ts === "number" ? e.ts : 0,
  };
}

export async function GET() {
  const redis = getRedis();
  if (!redis) return json({ entries: [] });
  try {
    const raw = await redis.lrange<any>(KEY, 0, READ_N - 1);
    const entries = (raw || []).map(normalize).filter(Boolean);
    return json({ entries });
  } catch {
    return json({ entries: [] });
  }
}

export async function POST(req: Request) {
  const redis = getRedis();
  if (!redis) return json({ error: "Guestbook is offline right now." }, 503);

  let body: any;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Bad request." }, 400);
  }

  const name = clean(body?.name, 30) || "Anonymous Wiener";
  const msg = clean(body?.msg, 240);
  if (!msg) return json({ error: "Write a little something first! ✍️" }, 400);

  // anti-spam: per-IP limits
  const ip = clientIp(req);
  try {
    const perMin = await bump(redis, `gb:min:${ip}`, 60);
    if (perMin > 4) {
      return json({ error: "Slow down, you eager beaver! 🦫 One sec between messages." }, 429);
    }
    const perDay = await bump(redis, `gb:day:${ip}:${dayKey()}`, 90000);
    if (perDay > 40) {
      return json({ error: "That's plenty of signing for one day! Come back tomorrow 🌭" }, 429);
    }
  } catch {
    // fail open — anti-spam is best-effort
  }

  const entry: Entry = { name, msg, ts: Date.now() };
  try {
    await redis.lpush(KEY, JSON.stringify(entry));
    await redis.ltrim(KEY, 0, MAX_KEEP - 1);
  } catch {
    return json({ error: "Couldn't save your message — try again!" }, 502);
  }

  return json({ ok: true, entry });
}
