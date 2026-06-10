# 🌭 PeeWeeDogs

> _the wieniest website on the web_

A cool, quirky, unapologetically retro-90s shrine to dachshunds. Browse a Hall of
Fame of AI-conjured wiener celebrities, gawk at real dachshunds pulled live from
the public record, and — best of all — **upload a photo of your own dachshund and
dress it up in a fancy AI costume.**

🔗 **Live:** https://peeweedogs.vercel.app

![retro vibes](https://img.shields.io/badge/best%20viewed%20in-Netscape%20Navigator-ff00cc) ![made with](https://img.shields.io/badge/made%20with-%F0%9F%8C%AD-yellow)

## Features

- **👗 Dress-Up Booth** — upload your real dachshund, pick from 12 costumes (or
  describe your own), and Google's Gemini image model keeps your actual dog while
  adding the outfit.
- **🏆 Hall of Fame** — original AI-generated dachshund celebrities with bios.
- **📷 Real Wieners of the Web** — genuine dachshunds, live from the free
  [Dog CEO API](https://dog.ceo/dog-api/).
- **📖 Shared Guestbook** — real, durable, shared across all visitors.
- **🛡️ Cost guardrails** — per-IP rate limiting and a hard daily spend cap so the
  paid AI endpoint can't be abused.

## Stack

- [Next.js](https://nextjs.org) (App Router) + React
- [Google Gemini 2.5 Flash Image](https://ai.google.dev/) for the dress-up edits
- [Upstash for Redis](https://upstash.com/) for rate limiting, the spend cap, and the guestbook
- Deployed on [Vercel](https://vercel.com)

## Local development

```bash
npm install
cp .env.example .env.local   # then fill in your keys
npm run dev                  # http://localhost:3000
```

See [`.env.example`](.env.example) for the required environment variables.

### Regenerating assets

```bash
# AI Hall of Fame portraits (needs GEMINI_API_KEY)
set -a; . ./.env.local; set +a; node scripts/generate-gallery.mjs

# Fresh real dachshunds from the Dog CEO API
node scripts/fetch-real-dogs.mjs

# Seed the shared guestbook (needs Upstash creds)
set -a; . ./.env.local; set +a; node scripts/seed-guestbook.mjs
```

## Cost

The dress-up feature uses Gemini 2.5 Flash Image at roughly **$0.04 per generated
image**. A hard daily cap (`DRESSUP_DAILY_CAP`, default 250/day ≈ $10/day) and
per-IP limits bound the worst case. Hosting and the Redis store both run on free
tiers.

---

Made with 🌭 and way too much HTML. © forever, PeeWeeDogs.
