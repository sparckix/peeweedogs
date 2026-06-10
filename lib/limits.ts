import { getRedis, clientIp, dayKey, bump } from "./redis";

// ----- tunables (all overridable via env on Vercel) -----
// Global hard cap on paid generations per UTC day. At ~$0.04/image this bounds
// the daily Gemini bill. Default 250/day ≈ $10/day max.
const DAILY_CAP = Number(process.env.DRESSUP_DAILY_CAP || 250);
// Per-IP limits — generous for a real user dressing up their dog, brutal to bots.
const PER_IP_PER_MIN = Number(process.env.DRESSUP_IP_PER_MIN || 5);
const PER_IP_PER_DAY = Number(process.env.DRESSUP_IP_PER_DAY || 25);

export type GuardResult =
  | { ok: true }
  | { ok: false; status: number; error: string };

// Enforces, in order: per-IP/min, per-IP/day, then the global daily spend cap.
// IP checks run BEFORE the global counter so one spammer can't inflate the cap.
// Philosophy: fail OPEN on per-IP check errors (UX), fail CLOSED on the global
// cap (protect the wallet — the user's explicit ask).
export async function guardDressup(req: Request): Promise<GuardResult> {
  const redis = getRedis();
  if (!redis) return { ok: true }; // creds absent (local/misconfig) → no limiting

  const ip = clientIp(req);
  const day = dayKey();

  // 1 & 2: per-IP limits (fail open on Redis hiccup)
  try {
    const perMin = await bump(redis, `rl:min:${ip}`, 60);
    if (perMin > PER_IP_PER_MIN) {
      return {
        ok: false,
        status: 429,
        error: "Whoa there, speed demon! 🐕💨 Give the wieners a sec — try again in a minute.",
      };
    }
    const perDay = await bump(redis, `rl:day:${ip}:${day}`, 90000);
    if (perDay > PER_IP_PER_DAY) {
      return {
        ok: false,
        status: 429,
        error: `You've dressed up ${PER_IP_PER_DAY} wieners today — that's a LOT of costumes! 🌭 Come back tomorrow.`,
      };
    }
  } catch {
    // ignore — per-IP limiting is secondary
  }

  // 3: global daily spend cap (fail CLOSED to protect the bill)
  try {
    const total = await bump(redis, `cap:${day}`, 90000);
    if (total > DAILY_CAP) {
      return {
        ok: false,
        status: 503,
        error: "The Costumatron™ is napping for the day 😴 (it got SO many requests!). Come back tomorrow for more dress-up fun!",
      };
    }
  } catch {
    return {
      ok: false,
      status: 503,
      error: "The Costumatron™ is catching its breath 🐌 — please try again in a moment.",
    };
  }

  return { ok: true };
}
