import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "projects");

const files = [
  // desky
  ["desky", "Tela do timer de foco", "https://raw.githubusercontent.com/huneyoliv/desky/main/photos/portuguese/timer.png", "timer.webp"],
  ["desky", "Tela de grupos de estudo", "https://raw.githubusercontent.com/huneyoliv/desky/main/photos/portuguese/chat_de_grupos.png", "grupos.webp"],
  ["desky", "Tela de rankings", "https://raw.githubusercontent.com/huneyoliv/desky/main/photos/portuguese/rankings.png", "rankings.webp"],
  ["desky", "Tela de perfil", "https://raw.githubusercontent.com/huneyoliv/desky/main/photos/portuguese/perfil.png", "perfil.webp"],
  // vematize
  ["vematize", "Painel do Vematize", "https://raw.githubusercontent.com/huneyoliv/vematize/main/img/img.png", "painel.webp"],
  ["vematize", "Tela do Vematize 2", "https://raw.githubusercontent.com/huneyoliv/vematize/main/img/img2.png", "tela-2.webp"],
  ["vematize", "Tela do Vematize 3", "https://raw.githubusercontent.com/huneyoliv/vematize/main/img/img3.png", "tela-3.webp"],
  ["vematize", "Tela do Vematize 4", "https://raw.githubusercontent.com/huneyoliv/vematize/main/img/img4.png", "tela-4.webp"],
  // tg-cloner
  ["tg-cloner", "Canal de origem no TG Cloner", "https://raw.githubusercontent.com/huneyoliv/tg-cloner/main/img/source_channel.jpeg", "canal.webp"],
];

for (const [slug, alt, url, name] of files) {
  const dir = path.join(outDir, slug);
  fs.mkdirSync(dir, { recursive: true });
  const res = await fetch(url);
  if (!res.ok) {
    console.warn(`skip ${url}: HTTP ${res.status}`);
    continue;
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  const out = path.join(dir, name);
  const info = await sharp(buffer)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out);
  console.log(`${slug}/${name}: ${info.width}x${info.height} (${(info.size / 1024).toFixed(0)} KB)`);
}
