// Prepares every photo in public/images for the web: several widths, AVIF and WebP,
// plus a tiny blurred preview. Runs before each build and only redoes photos that changed.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC = "public/images", OUT = "public/img", MANIFEST = "lib/image-manifest.json";
const WIDTHS = [320, 480, 768, 1080, 1440, 1920, 2400];
mkdirSync(OUT, { recursive: true });
const old = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, "utf8")) : {};
const manifest = {}, keep = new Set();
let made = 0;

for (const file of readdirSync(SRC).filter((f) => f.endsWith(".jpg")).sort()) {
  const name = path.basename(file, ".jpg");
  const buf = readFileSync(path.join(SRC, file));
  const hash = createHash("sha1").update(buf).digest("hex").slice(0, 8);
  await Promise.all(WIDTHS.map(async (w) => {
    const base = `${name}.${hash}-${w}`;
    for (const [ext, options] of [["webp", { quality: 74 }], ["avif", { quality: 54, effort: 3 }]]) {
      const out = path.join(OUT, `${base}.${ext}`);
      keep.add(`${base}.${ext}`);
      if (existsSync(out)) continue;
      await sharp(buf).resize({ width: w, withoutEnlargement: true })[ext](options).toFile(`${out}.tmp`);
      renameSync(`${out}.tmp`, out); // Only complete files get the final name.
      made++;
    }
  }));
  const blur = old[name]?.hash === hash ? old[name].blur : `data:image/webp;base64,${(await sharp(buf).resize(16).webp({ quality: 40 }).toBuffer()).toString("base64")}`;
  manifest[name] = { hash, blur };
}
// Remove only this script's own output for photos that were replaced.
for (const f of readdirSync(OUT)) if (/\.[0-9a-f]{8}-\d+\.(webp|avif)$/.test(f) && !keep.has(f)) unlinkSync(path.join(OUT, f));
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + "\n");
console.log(`Photos ready: ${Object.keys(manifest).length} (${made} files created)`);
