import sharp from "sharp";
import fs from "node:fs";
const report = [];
for (const file of fs
  .readdirSync("public/images")
  .filter((f) => f.endsWith(".png"))) {
  const p = "public/images/" + file;
  const meta = await sharp(p).metadata();
  const out = p.replace(".png", ".webp");
  await sharp(p)
    .resize({ width: 1280, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(out);
  await sharp(p)
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(p.replace(".png", "-640.webp"));
  report.push({
    file,
    before: fs.statSync(p).size,
    after: fs.statSync(out).size,
    width: meta.width,
    height: meta.height,
  });
}
const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#081d30"/><rect x="70" y="75" width="14" height="14" fill="#0075cd"/><text x="105" y="95" font-family="Arial" font-size="30" font-weight="bold" fill="white">HEGRIX</text><text x="70" y="275" font-family="Arial" font-size="64" font-weight="bold" fill="white">Build smarter.</text><text x="70" y="355" font-family="Arial" font-size="64" font-weight="bold" fill="white">Automate better.</text><text x="70" y="435" font-family="Arial" font-size="64" font-weight="bold" fill="#72c4ff">Scale faster.</text><text x="70" y="550" font-family="Arial" font-size="23" fill="#b3c5d4">Odoo ERP · AI automation · Custom software</text></svg>`;
await sharp(Buffer.from(svg)).png().toFile("public/og-hegrix.png");
fs.writeFileSync(
  "docs/image-optimization.json",
  JSON.stringify(report, null, 2),
);
console.log(report);
