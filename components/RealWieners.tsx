"use client";

import { useState } from "react";

const REAL_CAPS = [
  "spotted in the wild 🌭",
  "long boy",
  "majestic",
  "certified good boy",
  "100% real wiener",
  "no thoughts, just snacks",
  "smol but mighty",
  "professional loafer",
  "would boop",
  "elite floof",
  "tube of joy",
  "sausage supreme",
  "danger noodle (friendly)",
  "vibing",
  "born to bork",
  "snack enthusiast",
  "low rider",
  "absolute unit (lengthwise)",
];

const TILTS = [-3, 2, -1.5, 3, -2.5, 1.5, -2, 2.5];

export default function RealWieners({ initial }: { initial: string[] }) {
  const [pics, setPics] = useState<string[]>(initial);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function fetchMore() {
    setLoading(true);
    setErr(null);
    try {
      // straight from the live Dog CEO API — real, public-record dachshunds
      const r = await fetch("https://dog.ceo/api/breed/dachshund/images/random/8");
      const j = await r.json();
      if (j.status !== "success" || !Array.isArray(j.message)) {
        throw new Error("bad response");
      }
      setPics((prev) => [...j.message, ...prev]);
    } catch {
      setErr("The wiener pipeline clogged 🌭 — try again in a sec!");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div style={{ textAlign: "center", marginBottom: 14 }}>
        <button className="btn95" onClick={fetchMore} disabled={loading}>
          {loading ? "🐕 fetching..." : "🔄 Fetch fresh wieners!"}
        </button>
        {err && <div className="errbox" style={{ maxWidth: 360, margin: "8px auto" }}>{err}</div>}
      </div>
      <div className="grid realgrid">
        {pics.map((src, i) => (
          <div
            className="polaroid"
            key={`${i}-${src}`}
            style={{ ["--tilt" as any]: `${TILTS[i % TILTS.length]}deg` }}
          >
            <img src={src} alt="a real dachshund" loading="lazy" />
            <div className="cap">{REAL_CAPS[i % REAL_CAPS.length]}</div>
          </div>
        ))}
      </div>
    </>
  );
}
