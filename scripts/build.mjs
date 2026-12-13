import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(rootDir, "dist");

const ROOT_FILES = [
  "index.html",
  "manifest.json",
  "sw.js",
  "icon.svg",
  "favicon-32x32.png",
  "apple-touch-icon.png",
  "pwa-192x192.png",
  "pwa-512x512.png",
  "pwa-maskable-512x512.png",
  "og-image.png"
];

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

let copiedFiles = 0;
for (const file of ROOT_FILES) {
  const src = path.join(rootDir, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(distDir, file));
    copiedFiles += 1;
  }
}

const assetsSrc = path.join(rootDir, "assets");
const assetsDest = path.join(distDir, "assets");
if (fs.existsSync(assetsSrc)) {
  fs.cpSync(assetsSrc, assetsDest, { recursive: true, force: true });
  copiedFiles += fs.readdirSync(assetsDest).length;
}

console.log(`Built Barangay Poblacion portal into dist/ (${copiedFiles} files).`);
