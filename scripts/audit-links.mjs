import fs from "node:fs";
import path from "node:path";

const root = path.resolve("src");
const files = [];
const walk = (d) => {
  for (const f of fs.readdirSync(d)) {
    const p = path.join(d, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx?|jsx?)$/.test(f)) files.push(p);
  }
};
walk(root);

const app = fs.readFileSync(path.join(root, "App.tsx"), "utf8");
const routes = new Set([...app.matchAll(/path="([^"]+)"/g)].map((m) => m[1]));
const lp = fs.readFileSync(path.join(root, "data", "loanProductPages.ts"), "utf8");
for (const m of lp.matchAll(/^\s{4}slug:\s*["']([^"']+)["']/gm)) routes.add(`/${m[1]}`);

const patterns = [
  /\bto=\{?["'`](\/[^"'`?#{}]*)/g,
  /\bhref=\{?["'`](\/[^"'`?#{}]*)/g,
  /navigate\(\s*["'`](\/[^"'`?#{}]*)/g,
  /\b(?:to|path|link|href):\s*["'`](\/[^"'`?#{}]*)/g,
  /:\s*["'](\/[a-z][a-z0-9&-]*(?:\/[a-z0-9&-]+)*)["']/g,
];

const matchRoute = (url) => {
  if (routes.has(url)) return true;
  for (const r of routes) {
    if (!r.includes(":")) continue;
    const re = new RegExp("^" + r.replace(/:[^/]+/g, "[^/]+") + "$");
    if (re.test(url)) return true;
  }
  return false;
};

const publicDir = path.resolve("public");
const broken = [];
for (const f of files) {
  const src = fs.readFileSync(f, "utf8");
  for (const re of patterns) {
    for (const m of src.matchAll(re)) {
      let url = decodeURI(m[1]).replace(/\/$/, "") || "/";
      if (url.startsWith("/api") || url.startsWith("/rupeedial-backend") || url.startsWith("/images")) continue;
      if (/\.[a-z0-9]{2,5}$/i.test(url)) {
        if (!fs.existsSync(path.join(publicDir, url))) broken.push(`${path.relative(root, f)}: asset ${url}`);
        continue;
      }
      if (!matchRoute(url)) broken.push(`${path.relative(root, f)}: ${url}`);
    }
  }
}
console.log("routes:", routes.size);
console.log([...new Set(broken)].join("\n") || "no broken links");
