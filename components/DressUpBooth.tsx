"use client";

import { useCallback, useRef, useState } from "react";
import { COSTUMES } from "../lib/costumes";

// Downscale + recompress in the browser so we never ship a giant phone photo
// across the wire (keeps us well under platform body limits).
function fileToScaledDataUrl(file: File, maxDim = 1024): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("That doesn't look like an image."));
      img.onload = () => {
        let { width, height } = img;
        if (Math.max(width, height) > maxDim) {
          const s = maxDim / Math.max(width, height);
          width = Math.round(width * s);
          height = Math.round(height * s);
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) return reject(new Error("Canvas not supported."));
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", 0.88));
      };
      img.src = reader.result as string;
    };
    reader.readAsDataURL(file);
  });
}

const TIPS = [
  "Teaching the wiener to pose...",
  "Steaming the tiny costume...",
  "Negotiating with a very stubborn dachshund...",
  "Applying floof...",
  "Bribing with snacks...",
  "Adjusting the little hat...",
];

export default function DressUpBooth() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [costume, setCostume] = useState<string>("pirate");
  const [custom, setCustom] = useState<string>("");
  const [useCustom, setUseCustom] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tip, setTip] = useState(TIPS[0]);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [hot, setHot] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(async (file?: File | null) => {
    if (!file) return;
    setError(null);
    setResult(null);
    if (!file.type.startsWith("image/")) {
      setError("Please pick an image file (jpg, png, etc).");
      return;
    }
    try {
      const dataUrl = await fileToScaledDataUrl(file);
      setPhoto(dataUrl);
    } catch (e: any) {
      setError(e?.message || "Could not load that photo.");
    }
  }, []);

  const dressUp = useCallback(async () => {
    if (!photo) {
      setError("Upload a photo of your wiener dog first!");
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);
    // cycle through silly loading tips
    let i = 0;
    setTip(TIPS[0]);
    const timer = setInterval(() => {
      i = (i + 1) % TIPS.length;
      setTip(TIPS[i]);
    }, 1800);
    try {
      const res = await fetch("/api/dressup", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(
          useCustom && custom.trim()
            ? { image: photo, custom: custom.trim() }
            : { image: photo, costume }
        ),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        throw new Error(data.error || `Something went wrong (${res.status}).`);
      }
      setResult(data.image);
    } catch (e: any) {
      setError(e?.message || "The costume machine broke. Try again!");
    } finally {
      clearInterval(timer);
      setLoading(false);
    }
  }, [photo, costume, custom, useCustom]);

  return (
    <div className="window booth" id="booth">
      <div className="window__bar">
        <span>👗 dress-up-booth.exe</span>
        <span className="dots">_ ▢ ✕</span>
      </div>
      <div className="window__body">
        <p style={{ marginTop: 0, textAlign: "center", fontWeight: "bold" }}>
          Upload a photo of YOUR real dachshund and our patented AI Costumatron™
          will dress 'em up! 🌭✨
        </p>
        <div className="lane">
          {/* LEFT: upload + costume picker */}
          <div className="col">
            <div
              className={`dropzone${hot ? " hot" : ""}`}
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setHot(true);
              }}
              onDragLeave={() => setHot(false)}
              onDrop={(e) => {
                e.preventDefault();
                setHot(false);
                handleFile(e.dataTransfer.files?.[0]);
              }}
            >
              {photo ? (
                <img src={photo} alt="your dog" />
              ) : (
                <>
                  <div style={{ fontSize: 44 }}>📸🐶</div>
                  <div>
                    <b>Click or drop</b> a photo of your wiener here
                  </div>
                  <div style={{ fontSize: 12, color: "#555" }}>
                    (stays in your browser until you hit the button)
                  </div>
                </>
              )}
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
            </div>

            <p style={{ marginBottom: 4, fontWeight: "bold" }}>
              Pick a costume:
            </p>
            <div className="costumes">
              {COSTUMES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`costume${!useCustom && costume === c.id ? " sel" : ""}`}
                  onClick={() => {
                    setCostume(c.id);
                    setUseCustom(false);
                  }}
                  title={c.label}
                >
                  {c.emoji} {c.label}
                </button>
              ))}
            </div>

            <label style={{ display: "block", fontSize: 13, marginTop: 6 }}>
              <input
                type="checkbox"
                checked={useCustom}
                onChange={(e) => setUseCustom(e.target.checked)}
              />{" "}
              ...or describe your own costume:
            </label>
            <input
              className="costume"
              style={{ width: "100%", marginTop: 4 }}
              placeholder="e.g. a tiny scuba diver suit and flippers"
              value={custom}
              maxLength={160}
              onFocus={() => setUseCustom(true)}
              onChange={(e) => setCustom(e.target.value)}
            />

            <button
              className="bigbtn"
              onClick={dressUp}
              disabled={loading || !photo}
            >
              {loading ? "✨ Dressing 'em up... ✨" : "✨ DRESS 'EM UP! ✨"}
            </button>
            {error && <div className="errbox">😬 {error}</div>}
          </div>

          {/* RIGHT: result */}
          <div className="col">
            <div
              className="result"
              style={{
                minHeight: 200,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              {loading && (
                <div className="loadrow">
                  <div>{tip}</div>
                  <div className="loadbar">
                    <i />
                  </div>
                  <div style={{ fontSize: 12 }}>this takes ~10-20 seconds 🐌</div>
                </div>
              )}
              {!loading && result && (
                <>
                  <img src={result} alt="dressed up dog" />
                  <div className="linkbtns">
                    <a className="btn95" href={result} download="peeweedog.png">
                      💾 Save the pup
                    </a>{" "}
                    <button
                      className="btn95"
                      onClick={() => {
                        setResult(null);
                        setError(null);
                      }}
                    >
                      🔁 Another costume
                    </button>
                  </div>
                </>
              )}
              {!loading && !result && (
                <div style={{ color: "#555" }}>
                  <div style={{ fontSize: 40 }}>🪄</div>
                  Your masterpiece appears here!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
