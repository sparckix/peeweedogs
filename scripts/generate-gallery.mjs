// Generates the PeeWeeDogs "Hall of Fame" — original AI dachshund celebrities.
// Run with: set -a; . ./.env.local; set +a; node scripts/generate-gallery.mjs
import fs from "fs";
import path from "path";

const KEY = process.env.GEMINI_API_KEY;
if (!KEY) {
  console.error("Missing GEMINI_API_KEY");
  process.exit(1);
}
const MODEL = "gemini-2.5-flash-image";
const OUT = path.join(process.cwd(), "public", "gallery");
fs.mkdirSync(OUT, { recursive: true });

const STYLE =
  "Adorable studio portrait photograph of a dachshund (wiener dog), centered, " +
  "vivid colorful seamless backdrop, fun and wholesome, sharp focus, high detail, square crop. ";

const STARS = [
  ["wigglesworth", "a black tricorn pirate hat with skull-and-crossbones, an eyepatch, and a red sash, on a teal backdrop with a small treasure chest"],
  ["barksalot", "a tall purple wizard hat covered in golden stars and a matching star cape, on a deep blue backdrop with sparkles"],
  ["captainfloof", "a red superhero cape, blue chest emblem, and a tiny domino mask, on a bright comic-book backdrop"],
  ["duchess", "a golden jeweled crown and a red velvet ermine-trimmed royal robe, on a regal purple backdrop"],
  ["texmcnoodle", "a brown cowboy hat, red bandana, and a sheriff star badge, on a warm desert-sunset backdrop"],
  ["majortom", "a white astronaut spacesuit with a bubble helmet and mission patches, floating on a starry space backdrop"],
  ["djsausage", "a sparkly silver disco jacket, oversized 70s sunglasses, and a gold medallion, on a glittery purple backdrop"],
  ["dotcomstein", "a tiny pinstripe business suit with a red power tie and round glasses, on a clean office-grey backdrop"],
];

async function gen(prompt) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${KEY}`;
  const r = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
  });
  const j = await r.json();
  if (r.status !== 200) throw new Error(`HTTP ${r.status}: ${JSON.stringify(j).slice(0, 300)}`);
  for (const p of j.candidates?.[0]?.content?.parts || []) {
    if (p.inlineData?.data) return Buffer.from(p.inlineData.data, "base64");
  }
  throw new Error("no image returned");
}

for (const [id, outfit] of STARS) {
  const file = path.join(OUT, `${id}.png`);
  if (fs.existsSync(file)) {
    console.log("skip (exists):", id);
    continue;
  }
  try {
    const buf = await gen(STYLE + "Wearing " + outfit + ".");
    fs.writeFileSync(file, buf);
    console.log("✓", id, buf.length, "bytes");
  } catch (e) {
    console.error("✗", id, e.message);
  }
}
console.log("done");
