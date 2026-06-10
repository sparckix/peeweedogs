"use client";

import { useEffect, useState } from "react";

type Entry = { name: string; msg: string; ts: number };

// Shown only if the server guestbook is totally empty / unreachable.
const FALLBACK: Entry[] = [
  { name: "WienerLover99", msg: "this is the best website on the entire information superhighway!!1!", ts: 0 },
  { name: "SausageDad", msg: "dressed up my boy Frank as a wizard. he has never been more powerful. 10/10", ts: 0 },
];

function timeAgo(ts: number): string {
  if (!ts) return "long ago";
  const s = Math.floor((Date.now() - ts) / 1000);
  if (s < 60) return "just now";
  const m = Math.floor(s / 60);
  if (m < 60) return `${m} min ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h} hr ago`;
  const d = Math.floor(h / 24);
  return `${d} day${d > 1 ? "s" : ""} ago`;
}

export default function Guestbook() {
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const r = await fetch("/api/guestbook", { cache: "no-store" });
      const d = await r.json();
      setEntries(Array.isArray(d.entries) ? d.entries : []);
    } catch {
      // leave as-is
    } finally {
      setLoaded(true);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function sign(e: React.FormEvent) {
    e.preventDefault();
    if (!msg.trim() || sending) return;
    setSending(true);
    setError(null);
    try {
      const r = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, msg }),
      });
      const d = await r.json();
      if (!r.ok || d.error) throw new Error(d.error || "Could not sign.");
      setEntries((prev) => [d.entry, ...prev]);
      setName("");
      setMsg("");
    } catch (err: any) {
      setError(err?.message || "Could not sign the guestbook — try again!");
    } finally {
      setSending(false);
    }
  }

  const shown = entries.length ? entries : loaded ? FALLBACK : [];

  return (
    <div className="window" id="guestbook">
      <div className="window__bar">
        <span>📖 guestbook.html</span>
        <span className="dots">_ ▢ ✕</span>
      </div>
      <div className="window__body">
        <p style={{ marginTop: 0, fontWeight: "bold" }}>
          ✍️ Sign the guestbook! (these are REAL and shared with every visitor 🌍)
        </p>
        <form className="gbform" onSubmit={sign}>
          <input
            placeholder="Your name (or your dog's)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={30}
          />
          <textarea
            placeholder="Leave a nice message for the wieners..."
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            rows={3}
            maxLength={240}
          />
          <button className="btn95" type="submit" disabled={sending} style={{ alignSelf: "flex-start" }}>
            {sending ? "✒️ signing..." : "✒️ Sign it!"}
          </button>
        </form>
        {error && <div className="errbox">😬 {error}</div>}
        <div style={{ marginTop: 12 }}>
          {!loaded && <div style={{ color: "#666" }}>loading the book... 📖</div>}
          {loaded && shown.length === 0 && (
            <div style={{ color: "#666" }}>
              Be the FIRST to sign! ✨ The book is empty...
            </div>
          )}
          {shown.map((en, i) => (
            <div className="gbentry" key={`${en.ts}-${i}`}>
              <span className="who">{en.name}</span>{" "}
              <span className="when">— {timeAgo(en.ts)}</span>
              <div className="msg">{en.msg}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
