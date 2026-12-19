import { readFile, access } from "node:fs/promises";
import { constants } from "node:fs";
import assert from "node:assert/strict";

const base = "https://shimrana00-ux.github.io/apex-stack";
const sitemap = await readFile("sitemap.xml", "utf8");
const robots = await readFile("robots.txt", "utf8");
const portfolio = await readFile("portfolio/index.html", "utf8");

const urls = [...sitemap.matchAll(/<loc>(.*?)<\\/loc>/g)].map(m => m[1]);
assert.equal(urls.length, 55, `Expected 55 sitemap URLs (root, directory, 50 apps, 3 nested tools); found ${urls.length}`);
assert.equal(new Set(urls).size, urls.length, "Sitemap URLs must be unique");
assert.ok(robots.includes(`${base}/sitemap.xml`), "robots.txt must reference the sitemap");
assert.ok(portfolio.includes(`<link rel="canonical" href="${base}/portfolio/">`), "Portfolio canonical URL is missing");

const jsonLdMatch = portfolio.match(/<script type="application\\/ld\\+json">(.*?)<\\/script>/s);
assert.ok(jsonLdMatch, "Portfolio CollectionPage structured data is missing");
const jsonLd = JSON.parse(jsonLdMatch[1]);
assert.equal(jsonLd["@type"], "CollectionPage", "Expected CollectionPage schema");
assert.equal(jsonLd.mainEntity?.numberOfItems, 50, "Structured data must describe 50 apps");
assert.equal(jsonLd.mainEntity?.itemListElement?.length, 50, "Structured data must list all 50 apps");

for (const url of urls) {
  const pathname = new URL(url).pathname.replace(/^\\/apex-stack\\//, "");
  const route = pathname.endsWith("/") ? pathname : pathname + "/";
  const file = route === "" ? "index.html" : route + "index.html";
  await access(file, constants.R_OK);
}
console.log(`SEO validation passed: ${urls.length} unique routes, valid JSON-LD, canonical metadata, and robots sitemap reference.`);
