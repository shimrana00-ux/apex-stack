import { chromium } from "playwright";
import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";

const root = "portfolio/apps";
const slugs = (await readdir(root)).filter(async name => {
  try { return (await stat(join(root, name, "index.html"))).isFile(); } catch { return false; }
});
const folders = [];
for (const name of await readdir(root)) {
  try { if ((await stat(join(root, name, "index.html"))).isFile()) folders.push(name); } catch {}
}
if (folders.length !== 42) throw new Error(`Expected 42 app folders, found ${folders.length}`);

const browser = await chromium.launch({ headless: true });
const failures = [];
for (const slug of folders) {
  const page = await browser.newPage();
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    const response = await page.goto(`http://127.0.0.1:4173/portfolio/apps/${encodeURIComponent(slug)}/`, { waitUntil: "domcontentloaded" });
    if (!response || response.status() !== 200) throw new Error(`HTTP ${response?.status() ?? "no response"}`);
    const title = await page.title();
    if (!title.trim()) throw new Error("Missing document title");
    const bodyText = await page.locator("body").innerText();
    if (bodyText.trim().length < 10) throw new Error("Page body is empty");
    if (slug.startsWith("2048-") || slug === "fibonacci-2584" || slug === "gravity-2048" || slug === "zen-256" || slug === "blitz-2048" || slug === "alchemy-2048" || slug === "antimatter-2048" || slug === "power-up-2048" || slug === "grandmaster-2048") {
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
console.log(`Browser smoke test: ${folders.length - failures.length}/${folders.length} apps passed`);
if (failures.length) process.exit(1);
