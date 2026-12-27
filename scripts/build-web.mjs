// Copies the web app (repo root) into www/ for Capacitor. No bundler needed.
import { cpSync, rmSync, mkdirSync, readdirSync, statSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const SKIP = new Set(["www", "ios", "android", "node_modules", "docs", "design", "worker", "scripts", ".git", ".github", "package.json", "package-lock.json", "capacitor.config.json", "README.md", "wrangler.toml", ".gitignore"]);
rmSync("www", { recursive: true, force: true });
mkdirSync("www");
let n = 0;
for (const f of readdirSync(".")) {
  if (SKIP.has(f) || f.startsWith(".")) continue;
  cpSync(f, join("www", f), { recursive: true });
  n += statSync(f).isDirectory() ? 0 : 1;
}
// Security headers for the website on Cloudflare (the iPhone app ignores this file). The page policy comes from index.html.
const csp = readFileSync("index.html", "utf8").match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
writeFileSync("www/_headers", `/*
  Content-Security-Policy: ${csp.replaceAll(" capacitor://localhost", "")}; frame-ancestors 'none'
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: no-referrer
  Cross-Origin-Opener-Policy: same-origin
  Permissions-Policy: microphone=(self), camera=(), geolocation=(), payment=(), usb=()
`);
console.log(`www/ ready (${n} files + folders copied)`);
