import express from "express";
import qr from "qr-image";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = process.env.PORT || 3001;

const MAX_URL_LENGTH = 2048;
const FORMATS = { png: "image/png", svg: "image/svg+xml" };

// Accept only well-formed http(s) URLs. Adds https:// when the user leaves it off.
function normalizeUrl(input) {
  if (typeof input !== "string") return null;
  const trimmed = input.trim();
  if (!trimmed || trimmed.length > MAX_URL_LENGTH) return null;

  const candidate = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return null;
    if (!parsed.hostname.includes(".")) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

app.use(express.static(path.join(__dirname, "public")));

// GET /api/qr?url=example.com&format=png|svg
app.get("/api/qr", (req, res) => {
  const url = normalizeUrl(req.query.url);
  if (!url) {
    return res.status(400).json({
      error: "Provide a valid http(s) URL in the 'url' query parameter.",
    });
  }

  const format = (req.query.format || "png").toString().toLowerCase();
  if (!FORMATS[format]) {
    return res.status(400).json({ error: "format must be 'png' or 'svg'." });
  }

  res.type(FORMATS[format]);
  qr.image(url, { type: format }).pipe(res);
});

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.listen(port, () => {
  console.log(`QR server running on http://localhost:${port}`);
});
