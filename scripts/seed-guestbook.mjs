// One-time seed of the shared guestbook with classic entries.
// Run: set -a; . ./.env.local; set +a; node scripts/seed-guestbook.mjs
import { Redis } from "@upstash/redis";

const redis = new Redis({
  url: process.env.KV_REST_API_URL,
  token: process.env.KV_REST_API_TOKEN,
});

const KEY = "guestbook";
const now = Date.now();
const DAY = 86400000;
const HOUR = 3600000;

// oldest -> newest (lpush puts newest at the front)
const seeds = [
  { name: "Anonymous", msg: "i don't even own a dog and i visit daily", ts: now - 12 * DAY },
  { name: "xX_floofqueen_Xx", msg: "Duchess Pennylick is my role model 👑", ts: now - 4 * DAY },
  { name: "SausageDad", msg: "dressed up my boy Frank as a wizard. he has never been more powerful. 10/10", ts: now - 1 * DAY },
  { name: "WienerLover99", msg: "this is the best website on the entire information superhighway!!1!", ts: now - 2 * HOUR },
];

const len = await redis.llen(KEY);
if (len > 0) {
  console.log(`guestbook already has ${len} entries — skipping seed.`);
  process.exit(0);
}
for (const s of seeds) {
  await redis.lpush(KEY, JSON.stringify(s));
}
console.log(`seeded ${seeds.length} entries.`);
