// Copies the web app (repo root) into www/ for Capacitor. No bundler needed.
import { cpSync, rmSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
const SKIP = new Set(["www", "ios", "android", "node_modules", "docs", "design", "worker", "scripts", ".git", ".github", "package.json", "package-lock.json", "capacitor.config.json", "README.md", ".gitignore"]);
rmSync("www", { recursive: true, force: true });
mkdirSync("www");
let n = 0;
for (const f of readdirSync(".")) {
  if (SKIP.has(f) || f.startsWith(".")) continue;
  cpSync(f, join("www", f), { recursive: true });
  n += statSync(f).isDirectory() ? 0 : 1;
}
console.log(`www/ ready (${n} files + folders copied)`);
