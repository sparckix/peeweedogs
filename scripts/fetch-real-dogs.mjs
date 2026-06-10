// Fetches real dachshund photos from the free Dog CEO API (public dog-photo
// dataset) and saves them locally so the site never hotlinks / breaks.
// Run with: node scripts/fetch-real-dogs.mjs
import fs from "fs";
import path from "path";

const OUT = path.join(process.cwd(), "public", "real-dogs");
fs.mkdirSync(OUT, { recursive: true });

const COUNT = 18;

const res = await fetch(`https://dog.ceo/api/breed/dachshund/images/random/${COUNT}`);
const data = await res.json();
if (data.status !== "success") {
  console.error("Dog CEO API error:", JSON.stringify(data).slice(0, 200));
  process.exit(1);
}

const manifest = [];
let i = 0;
for (const url of data.message) {
  i++;
  const ext = (url.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const fname = `wiener-${String(i).padStart(2, "0")}.${ext}`;
  try {
    const r = await fetch(url);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const buf = Buffer.from(await r.arrayBuffer());
    fs.writeFileSync(path.join(OUT, fname), buf);
    manifest.push({ file: `/real-dogs/${fname}`, source: url });
    console.log("✓", fname, buf.length, "bytes");
  } catch (e) {
    console.error("✗", url, e.message);
  }
}

fs.writeFileSync(
  path.join(OUT, "manifest.json"),
  JSON.stringify(manifest, null, 2)
);
console.log(`done — ${manifest.length} real wieners saved`);
