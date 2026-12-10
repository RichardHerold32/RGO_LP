/**
 * Makes small copies of gallery photos for the grid, so the page does not load full-size
 * photos until one is opened.
 *
 *   npm run thumbs -- public/RGO_2026_Level1_Best_Photos
 *
 * Writes an 800px-wide JPEG of every photo in the folder to its `thumbs/` sub-folder.
 * Uses sharp, which comes with Next.js.
 */
import { mkdirSync, readdirSync } from "node:fs";
import { join } from "node:path";

const folder = process.argv[2];
if (!folder) {
  console.error("Give the photo folder, e.g. npm run thumbs -- public/RGO_2026_Level1_Best_Photos");
  process.exit(1);
}

let sharp;
try {
  sharp = (await import("sharp")).default;
} catch {
  console.error("sharp is not installed. Run `npm install` first (it comes with Next.js).");
  process.exit(1);
}

const out = join(folder, "thumbs");
mkdirSync(out, { recursive: true });

for (const file of readdirSync(folder).filter((name) => /\.(jpe?g|png|webp)$/i.test(name))) {
  const target = join(out, file.replace(/\.(png|webp)$/i, ".jpg"));
  const info = await sharp(join(folder, file))
    .rotate()
    .resize({ width: 800, withoutEnlargement: true })
    .jpeg({ quality: 72, progressive: true, mozjpeg: true })
    .toFile(target);
  console.log(`${file} -> thumbs/ ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
}
