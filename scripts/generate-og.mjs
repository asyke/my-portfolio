import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#f6f4ef"/>
  <rect x="64" y="64" width="1072" height="502" fill="none" stroke="#e7e2d9" stroke-width="2"/>
  <text x="96" y="260" font-family="Georgia, 'Times New Roman', serif" font-size="64" font-weight="600" fill="#1c1917">Asylbek Ibrakhimov</text>
  <text x="96" y="340" font-family="Arial, Helvetica, sans-serif" font-size="32" fill="#57534e">Full-stack software engineer · Chicago</text>
  <text x="96" y="420" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#57534e">asylbek.dev</text>
</svg>`;

const png = await sharp(Buffer.from(svg)).png().toBuffer();
writeFileSync(join(root, "public", "og.png"), png);
console.log("wrote public/og.png");
