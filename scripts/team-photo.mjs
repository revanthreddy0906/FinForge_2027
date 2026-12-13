/**
 * Prepares one team photo for /team: crops it to 4:5, writes a WebP to src/assets/team and drops
 * all metadata (camera, location). Keep the original out of the repository.
 *
 *   node scripts/team-photo.mjs <original> <slug> <left> <top> <width>
 *
 * left, top and width are pixels in the original; the height follows from the 4:5 shape.
 * Small crops are never enlarged.
 */
import path from "node:path";
import sharp from "sharp";

const [source, slug, ...numbers] = process.argv.slice(2);
const [left, top, width] = numbers.map(Number);

if (!source || !/^[a-z-]+$/.test(slug ?? "") || ![left, top, width].every(Number.isInteger)) {
  console.error("Usage: node scripts/team-photo.mjs <original> <slug> <left> <top> <width>");
  process.exit(1);
}

const outDir = path.join(import.meta.dirname, "..", "src", "assets", "team");
// Bake in the camera's rotation first, so the crop uses the picture as people see it.
const upright = await sharp(source).rotate().toBuffer();
const file = path.join(outDir, `${slug}.webp`);
const info = await sharp(upright)
  .extract({ left, top, width, height: Math.round((width * 5) / 4) })
  .resize({ width: 480, withoutEnlargement: true })
  .webp({ quality: 68, effort: 6 })
  .toFile(file);
console.log(`${file} ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
