import { readFile, access } from "node:fs/promises";
import { constants } from "node:fs";
import assert from "node:assert/strict";

const base = "https://shimrana00-ux.github.io/apex-stack";
const sitemap = await readFile("sitemap.xml", "utf8");
const portfolioSitemap = await readFile("portfolio/sitemap.xml", "utf8");
const robots = await readFile("robots.txt", "utf8");
const portfolio = await readFile("portfolio/index.html", "utf8");

const records = [...portfolio.matchAll(/^\["([^"]+)","([^"]+)","([^"]+)"/gm)];
assert.ok(records.length, "Directory records missing");
const recordSlugs = records.map(m => m[1]);
assert.equal(new Set(recordSlugs).size, recordSlugs.length, "Directory records must be unique");

// Derived from directory records: root sitemap = root + directory + 3 hubs
// (finance/games/creative) + every directory app + 3 nested productivity tools.
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(urls.length, records.length + 8, `Expected ${records.length + 8} sitemap URLs (root, directory, 3 hubs, ${records.length} directory apps, 3 nested tools); found ${urls.length}`);
assert.equal(new Set(urls).size, urls.length, "Sitemap URLs must be unique");
for (const slug of recordSlugs) {
  assert.ok(urls.includes(`${base}/portfolio/apps/${slug}/`), `Root sitemap missing directory app: ${slug}`);
}

// Portfolio sitemap = directory + 3 hubs + every directory app + 3 nested tools.
const portfolioUrls = [...portfolioSitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.equal(portfolioUrls.length, records.length + 7, `Expected ${records.length + 7} portfolio sitemap URLs (directory, 3 hubs, ${records.length} directory apps, 3 nested tools); found ${portfolioUrls.length}`);
assert.equal(new Set(portfolioUrls).size, portfolioUrls.length, "Portfolio sitemap URLs must be unique");
for (const slug of recordSlugs) {
  assert.ok(portfolioUrls.includes(`${base}/portfolio/apps/${slug}/`), `Portfolio sitemap missing directory app: ${slug}`);
}

assert.ok(robots.includes(`${base}/sitemap.xml`), "robots.txt must reference the sitemap");
assert.ok(portfolio.includes(`<link rel="canonical" href="${base}/portfolio/">`), "Portfolio canonical URL is missing");
assert.ok(portfolio.includes("Eleanor Ridge"), "Eleanor Ridge brand missing");
assert.ok(portfolio.includes("not independently completed SaaS products"), "Portfolio scope disclosure missing");

const jsonLdMatch = portfolio.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
assert.ok(jsonLdMatch, "Portfolio CollectionPage structured data is missing");
const jsonLd = JSON.parse(jsonLdMatch[1]);
assert.equal(jsonLd["@type"], "CollectionPage", "Expected CollectionPage schema");
assert.equal(jsonLd.mainEntity?.numberOfItems, records.length, "Structured data must describe every app");
assert.equal(jsonLd.mainEntity?.itemListElement?.length, records.length, "Structured data must list every app");
const jsonLdUrls = new Set(jsonLd.mainEntity.itemListElement.map(item => item.url));
for (const slug of recordSlugs) {
  assert.ok(jsonLdUrls.has(`${base}/portfolio/apps/${slug}/`), `JSON-LD missing directory app: ${slug}`);
}

for (const url of [...urls, ...portfolioUrls]) {
  const relative = new URL(url).pathname.replace(/^\/apex-stack\//, "");
  const file = relative ? relative.replace(/\/?$/, "/") + "index.html" : "index.html";
  await access(file, constants.R_OK);
}
console.log(`SEO validation passed: ${urls.length} root sitemap routes, ${portfolioUrls.length} portfolio sitemap routes, ${records.length} directory records, valid JSON-LD, canonical metadata, and robots sitemap reference.`);
