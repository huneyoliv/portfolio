import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const signatureSvg = fs.readFileSync(path.join(root, "public", "assinatura.svg"), "utf-8");

// Inline the signature with an explicit colour so it renders correctly on the dark canvas.
const signatureInner = signatureSvg
  .replace(/fill="currentColor"/g, 'fill="#F2F0EA"')
  .replace(/^<svg[^>]*>/, "")
  .replace(/<\/svg>\s*$/, "");

const esc = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function template({ kicker, title, subtitle }) {
  kicker = esc(kicker);
  title = esc(title);
  subtitle = esc(subtitle);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#111317"/>
      <stop offset="0.55" stop-color="#0B0C0E"/>
      <stop offset="1" stop-color="#15110A"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.2" r="0.7">
      <stop offset="0" stop-color="#F4A340" stop-opacity="0.32"/>
      <stop offset="1" stop-color="#F4A340" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="#2A2F37" stroke-width="1" opacity="0.55"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <rect x="28" y="28" width="1144" height="574" fill="none" stroke="#2A2F37" stroke-width="2"/>
  <g transform="translate(72 72)">
    <circle cx="8" cy="8" r="6" fill="#F4A340"/>
    <text x="26" y="14" font-family="ui-monospace,Consolas,monospace" font-size="20" fill="#F4A340" letter-spacing="4">${kicker}</text>
  </g>
  <g transform="translate(72 196) scale(0.32)">${signatureInner}</g>
  <text x="72" y="392" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-size="52" font-weight="700" fill="#F2F0EA">${title}</text>
  <text x="72" y="448" font-family="ui-monospace,Consolas,monospace" font-size="24" fill="#A3A9B4">${subtitle}</text>
  <g transform="translate(72 512)">
    <rect x="0" y="0" width="236" height="44" rx="22" fill="none" stroke="#F4A340" stroke-width="2"/>
    <text x="118" y="29" text-anchor="middle" font-family="Segoe UI,Helvetica,Arial,sans-serif" font-size="20" fill="#F4A340">huneyoliv.dev.br</text>
  </g>
  <g transform="translate(1000 520)" font-family="ui-monospace,Consolas,monospace" font-size="200" font-weight="700" fill="#F4A340" opacity="0.12">
    <text x="0" y="0">&lt;/&gt;</text>
  </g>
</svg>`;
}

const variants = [
  {
    out: "og-image.png",
    svg: template({
      kicker: "PORTFÓLIO 2026",
      title: "Desenvolvedor FullStack e Mobile",
      subtitle: "Da bancada de manutenção ao código em produção.",
    }),
  },
  {
    out: "og-image-en.png",
    svg: template({
      kicker: "PORTFOLIO 2026",
      title: "FullStack & Mobile Developer",
      subtitle: "From the repair bench to production code.",
    }),
  },
];

for (const { out, svg } of variants) {
  const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  fs.writeFileSync(path.join(root, "public", out), png);
  console.log(`${out}: ${(png.length / 1024).toFixed(0)} KB`);
}

// Apple touch icon (180x180) from the favicon.
const favicon = fs.readFileSync(path.join(root, "public", "favicon.svg"), "utf-8");
const icon = await sharp(Buffer.from(favicon)).resize(180, 180).png().toBuffer();
fs.writeFileSync(path.join(root, "public", "apple-touch-icon.png"), icon);
console.log("apple-touch-icon.png: 180x180");
