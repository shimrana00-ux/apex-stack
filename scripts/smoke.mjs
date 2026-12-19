import { chromium } from "playwright";
import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";

const root = "portfolio/apps";
async function collect(dir, prefix = "") {
  const found = [];
  for (const name of await readdir(dir)) {
    const full = join(dir, name);
    const rel = prefix ? prefix + "/" + name : name;
    const info = await stat(full);
    if (info.isDirectory()) found.push(...await collect(full, rel));
    else if (name === "index.html") found.push(prefix);
  }
  return found;
}
const pages = await collect(root);
if (pages.length !== 45) throw new Error(`Expected 45 browser pages (42 apps + 3 sub-apps), found ${pages.length}`);

const browser = await chromium.launch({ headless: true });
const failures = [];
{
  const hub = await browser.newPage();
  try {
    const response = await hub.goto("http://127.0.0.1:4173/portfolio/", { waitUntil: "domcontentloaded" });
    if (!response || response.status() !== 200) throw new Error("Umbrella directory did not return HTTP 200");
    const cards = hub.locator("article.card");
    if (await cards.count() !== 42) throw new Error(`Expected 42 directory cards, found ${await cards.count()}`);
    await hub.locator('button[data-cat="Games"]').click();
    if (await cards.count() !== 12) throw new Error(`Expected 12 game cards, found ${await cards.count()}`);
    await hub.locator('button[data-cat="All"]').click();
    await hub.locator("#search").fill("Option Sandbox");
    if (await cards.count() !== 1) throw new Error("Portfolio search did not isolate Option Sandbox");
    console.log("PASS portfolio directory: 42 cards, category filters and search");
  } catch (error) {
    failures.push({ slug: "portfolio", error: String(error) });
    console.error(`FAIL portfolio: ${error}`);
  } finally {
    await hub.close();
  }
}
for (const slug of pages) {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    const response = await page.goto(`http://127.0.0.1:4173/portfolio/apps/${slug.split("/").map(encodeURIComponent).join("/")}/`, { waitUntil: "domcontentloaded" });
    if (!response || response.status() !== 200) throw new Error(`HTTP ${response?.status() ?? "no response"}`);
    const title = await page.title();
    if (!title.trim()) throw new Error("Missing document title");
    const bodyText = await page.locator("body").innerText();
    if (bodyText.trim().length < 10) throw new Error("Page body is empty");
    if (slug.split("/").length === 1 && (slug.startsWith("2048-") || slug === "fibonacci-2584" || slug === "gravity-2048" || slug === "zen-256" || slug === "blitz-2048" || slug === "alchemy-2048" || slug === "antimatter-2048" || slug === "power-up-2048" || slug === "grandmaster-2048")) {
      const cells = await page.locator(".board .cell").count();
      if (!cells) throw new Error("Game board did not render");
      await page.keyboard.press("ArrowLeft");
    }
    if (errors.length) throw new Error(errors.join(" | "));
    console.log(`PASS ${slug}: ${title}`);
  } catch (error) {
    failures.push({ slug, error: String(error) });
    console.error(`FAIL ${slug}: ${error}`);
  } finally {
    await page.close();
  }
}
await browser.close();
console.log(`Browser smoke test: ${pages.length - failures.length}/${pages.length} pages passed`);
if (failures.length) process.exit(1);
