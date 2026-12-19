import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { optimize } from "svgo";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "assinatura_huney_oliveira.svg");
const targetDir = path.join(root, "public");
const target = path.join(targetDir, "assinatura.svg");

const input = fs.readFileSync(source, "utf-8");

// Remove C2PA manifest metadata left by the signing tool (not needed for rendering).
const stripped = input.replace(/<metadata>[\s\S]*?<\/metadata>/g, "");

const result = optimize(stripped, {
  multipass: true,
  floatPrecision: 0,
  js2svg: { pretty: false },
  plugins: ["preset-default", "removeMetadata", "removeTitle"],
});

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(target, result.data);

const inputKb = (fs.statSync(source).size / 1024).toFixed(1);
const outputKb = (fs.statSync(target).size / 1024).toFixed(1);
console.log(`assinatura.svg: ${inputKb} KB -> ${outputKb} KB`);
