import fs from "node:fs";

const pages = [
  "/",
  "/about",
  "/msme-loan",
  "/mudra-loan",
  "/home-loan",
  "/lap-loan",
  "/personal-loan",
  "/credit-cards",
  "/auto-loan",
  "/machinery-loan",
  "/education-loan",
  "/expert",
  "/check-eligibility",
  "/learn&earn",
  "/insurance",
  "/career",
  "/contact",
  "/community",
  "/pricing",
  "/privacy-policy",
  "/terms",
  "/refund-policy",
  "/bnpl-partners",
  "/bnpl-eligibility",
  "/partners",
  "/partners/demo",
  "/partners/digital",
  "/partners/agency",
];

const loan = fs.readFileSync("src/data/loanProductPages.ts", "utf8");
for (const match of loan.matchAll(/slug:\s*"([^"]+)"/g)) pages.push(`/${match[1]}`);

const products = fs.readFileSync("src/data/blogProducts.ts", "utf8");
for (const match of products.matchAll(/slug:\s*"([^"]+)"/g)) pages.push(`/blog/${match[1]}`);

const cats = fs.readFileSync("src/data/blogCategories.ts", "utf8");
for (const match of cats.matchAll(/"([a-z0-9-]+)"/g)) {
  if (match[1] !== "all" && match[1] !== "auto-loan") pages.push(`/blog/auto-loan/${match[1]}`);
}

for (const file of fs.readdirSync("src/data/blogs")) {
  const text = fs.readFileSync(`src/data/blogs/${file}`, "utf8");
  for (const match of text.matchAll(/slug:\s*"([^"]+)"/g)) pages.push(`/blog/post/${match[1]}`);
}

const unique = [...new Set(pages)];
const today = new Date().toISOString().slice(0, 10);
const body = unique
  .map((page) => `  <url>\n    <loc>https://rupeedial.com${page.replace(/&/g, "&amp;")}</loc>\n    <lastmod>${today}</lastmod>\n  </url>`)
  .join("\n");

fs.writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
);
console.log(unique.length);
