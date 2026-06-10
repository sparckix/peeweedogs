import { COSTUME_MAP } from "../../../lib/costumes";
import { guardDressup } from "../../../lib/limits";

// nano-banana / "the cheap one" — Gemini 2.5 Flash Image.
const MODEL = "gemini-2.5-flash-image";

export const runtime = "nodejs";
export const maxDuration = 60; // image edits can take ~10-30s
export const dynamic = "force-dynamic";

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json" },
  });
}

// Pull the raw base64 + mime out of a data URL (data:image/png;base64,XXXX)
function parseDataUrl(dataUrl: string): { mime: string; data: string } | null {
  const m = /^data:([^;]+);base64,(.+)$/s.exec(dataUrl || "");
  if (!m) return null;
  return { mime: m[1], data: m[2] };
}

export async function POST(req: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return json({ error: "Server is missing GEMINI_API_KEY." }, 500);

  let body: any;
  try {
    body = await req.json();
  } catch {
    return json({ error: "Invalid request body." }, 400);
  }

  const { image, costume, custom } = body || {};
  const parsed = parseDataUrl(image);
  if (!parsed) {
    return json({ error: "Please upload a valid image of your wiener dog." }, 400);
  }

  // Roughly cap payload (~8MB of base64) so we don't blow past platform limits.
  if (parsed.data.length > 8_000_000) {
    return json({ error: "That photo is a bit too big — try a smaller one." }, 413);
  }

  // Resolve the outfit text from a preset id, or a (sanitized) custom request.
  let outfit = "";
  if (costume && COSTUME_MAP[costume]) {
    outfit = COSTUME_MAP[costume].outfit;
  } else if (typeof custom === "string" && custom.trim()) {
    outfit = custom.trim().slice(0, 200);
  } else {
    return json({ error: "Pick a costume from the closet first!" }, 400);
  }

  // Rate-limit per IP and enforce the hard daily spend cap BEFORE the paid call.
  const guard = await guardDressup(req);
  if (!guard.ok) return json({ error: guard.error }, guard.status);

  const prompt =
    `Dress the dog in this photo in ${outfit}. ` +
    `CRITICAL: keep the same dog — preserve its exact face, fur color, markings, ` +
    `body shape, and pose. Keep the background the same. Only add the costume so it ` +
    `looks like the real dog is genuinely wearing it. Photorealistic, well-lit, ` +
    `wholesome and adorable. Do not add text or watermarks.`;

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${key}`;

  const payload = {
    contents: [
      {
        parts: [
          { text: prompt },
          { inlineData: { mimeType: parsed.mime, data: parsed.data } },
        ],
      },
    ],
    generationConfig: { responseModalities: ["IMAGE"] },
  };

  let resp: globalThis.Response;
  try {
    resp = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (e: any) {
    return json({ error: "Could not reach the costume machine. Try again." }, 502);
  }

  const result = await resp.json().catch(() => null);
  if (!resp.ok) {
    const msg = result?.error?.message || `Upstream error (${resp.status}).`;
    return json({ error: `The costume machine hiccuped: ${msg}` }, 502);
  }

  const parts = result?.candidates?.[0]?.content?.parts || [];
  for (const p of parts) {
    if (p?.inlineData?.data) {
      const mime = p.inlineData.mimeType || "image/png";
      return json({ image: `data:${mime};base64,${p.inlineData.data}` });
    }
  }

  // No image came back — maybe a safety refusal or a text-only reply.
  const text = parts.find((p: any) => p?.text)?.text;
  return json(
    {
      error:
        text ||
        "The costume machine got shy and didn't return an image. Try another photo!",
    },
    502
  );
}
