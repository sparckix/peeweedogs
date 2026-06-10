import { Redis } from "@upstash/redis";

// One shared client. Returns null only if creds are absent (e.g. a misconfigured
// local run) — in production the Upstash env vars are always present.
let _redis: Redis | null = null;
export function getRedis(): Redis | null {
  if (_redis) return _redis;
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  _redis = new Redis({ url, token });
  return _redis;
}

// Best-effort client IP (Vercel sets x-forwarded-for at the edge).
export function clientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

// UTC day bucket, e.g. "2026-06-10".
export function dayKey(d = new Date()): string {
  return d.toISOString().slice(0, 10);
}

// Fixed-window counter: INCR the key, set a TTL on first hit, return the count.
export async function bump(
  redis: Redis,
  key: string,
  ttlSec: number
): Promise<number> {
  const n = await redis.incr(key);
  if (n === 1) await redis.expire(key, ttlSec);
  return n;
}
