// Copies the static site into dist/ for deployment.
import { cpSync, rmSync, mkdirSync } from "node:fs";
const files = ["index.html", "privacy.html", "support.html", "privacy", "support", "styles.css", "favicon.svg", "apple-touch-icon.png", "icon-512.png", "robots.txt", "sitemap.xml", "vercel.json"];
rmSync("dist", { recursive: true, force: true });
mkdirSync("dist");
for (const f of files) cpSync(f, `dist/${f}`, { recursive: true });
console.log("Built dist/");
