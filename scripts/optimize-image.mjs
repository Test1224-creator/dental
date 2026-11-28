// Compress + resize an image into public/images as WebP (and optionally AVIF).
// Usage: node scripts/optimize-image.mjs <input> [--height N | --width N] [--name out]
//        [--quality 80] [--trim] [--avif]
// Size should be ~2x the size it is displayed at (sharp on retina, still small).
// --avif also writes <name>.avif (~30-50% smaller); serve it via <picture> with
// the .webp as fallback.
import sharp from "sharp";
import { mkdirSync, statSync } from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const input = args[0];
if (!input) {
  console.error(
    "Usage: node scripts/optimize-image.mjs <input> [--height N | --width N] [--name out] [--quality 80] [--trim] [--avif]",
  );
  process.exit(1);
}
const opt = (flag) => {
  const i = args.indexOf(flag);
  return i === -1 ? undefined : args[i + 1];
};

const width = opt("--width") ? Number(opt("--width")) : undefined;
const height = opt("--height") ? Number(opt("--height")) : undefined;
const quality = Number(opt("--quality") ?? 80);
const name = opt("--name") ?? path.parse(input).name;
const outDir = "public/images";

mkdirSync(outDir, { recursive: true });

const base = () => {
  let img = sharp(input);
  if (args.includes("--trim")) img = img.trim({ threshold: 40 });
  if (width || height) {
    img = img.resize({ width, height, fit: "inside", withoutEnlargement: true });
  }
  return img;
};

const kb = (b) => `${(b / 1024).toFixed(1)} KB`;
const report = (out, info) =>
  console.log(
    `${input} (${kb(statSync(input).size)}) -> ${out} ${info.width}x${info.height} (${kb(info.size)})`,
  );

const webpOut = path.join(outDir, `${name}.webp`);
report(webpOut, await base().webp({ quality, alphaQuality: 90, effort: 6 }).toFile(webpOut));

if (args.includes("--avif")) {
  const avifOut = path.join(outDir, `${name}.avif`);
  // AVIF looks as good as WebP at a noticeably lower quality number
  const avifQ = Math.max(30, quality - 22);
  report(avifOut, await base().avif({ quality: avifQ, effort: 6 }).toFile(avifOut));
}
