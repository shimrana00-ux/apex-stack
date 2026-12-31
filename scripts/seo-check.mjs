import { readFile, access } from "node:fs/promises";
import { constants } from "node:fs";
import assert from "node:assert/strict";

const base = "https://shimrana00-ux.github.io/apex-stack";
const sitemap = await readFile("sitemap.xml", "utf8");
const robots = await readFile("robots.txt", "utf8");
const portfolio = await readFile("portfolio/index.html", "utf8");

const records = [...portfolio.matchAll(/^\["([^"]+)","([^"]+)","([^"]+)"/gm)];
assert.ok(records.length, "Directory records missing");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(urls.length, records.length + 7, `Expected ${records.length + 7} sitemap URLs (root, directory, ${records.length} directory apps, 3 nested tools and 2 standalone pilot routes); found ${urls.length}`);
assert.equal(new Set(urls).size, urls.length, "Sitemap URLs must be unique");
assert.ok(robots.includes(`${base}/sitemap.xml`), "robots.txt must reference the sitemap");
assert.ok(portfolio.includes(`<link rel="canonical" href="${base}/portfolio/">`), "Portfolio canonical URL is missing");

const jsonLdMatch = portfolio.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
assert.ok(jsonLdMatch, "Portfolio CollectionPage structured data is missing");
const jsonLd = JSON.parse(jsonLdMatch[1]);
assert.equal(jsonLd["@type"], "CollectionPage", "Expected CollectionPage schema");
assert.equal(jsonLd.mainEntity?.numberOfItems, records.length, "Structured data must describe every app");
assert.equal(jsonLd.mainEntity?.itemListElement?.length, records.length, "Structured data must list every app");

for (const url of urls) {
  const relative = new URL(url).pathname.replace(/^\/apex-stack\//, "");
  const file = relative ? relative.replace(/\/?$/, "/") + "index.html" : "index.html";
  await access(file, constants.R_OK);
}
console.log(`SEO validation passed: ${urls.length} unique routes, valid JSON-LD, canonical metadata, and robots sitemap reference.`);
