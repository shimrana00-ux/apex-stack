import { chromium } from "playwright";
import { readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import assert from "node:assert/strict";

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
assert.equal(pages.length, 72, `Expected 72 standalone app pages, found ${pages.length}`);
const browser = await chromium.launch({ headless: true });
const failures = [];
const pass = (name, detail = "") => console.log(`PASS ${name}${detail ? ": " + detail : ""}`);
const fail = (name, error) => { failures.push({ name, error: String(error) }); console.error(`FAIL ${name}: ${error}`); };

{
  const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
  try {
    const response = await page.goto("http://127.0.0.1:4173/portfolio/", { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200, "directory should return HTTP 200");
    const cards = page.locator("article.card");
    assert.equal(await cards.count(), 60, "directory must contain exactly 60 cards");
    await page.locator('button[data-cat="Games"]').click();
    assert.equal(await cards.count(), 12, "Games filter should return 12 products");
    await page.locator('button[data-cat="All"]').click();
    await page.locator("#search").fill("Margin Calculator");
    assert.equal(await cards.count(), 1, "search should isolate Margin Calculator");
    assert.match(await cards.first().innerText(), /Margin Calculator/);
    pass("portfolio directory", "60 cards, category filters and search");
  } catch (e) { fail("portfolio directory", e); }
  finally { await page.close(); }
}

for (const slug of pages) {
  const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  try {
    const topSlug = slug.split("/")[0];
    if (["2048-classic","2048-cyber","fibonacci-2584","gravity-2048","zen-256","blitz-2048","alchemy-2048","antimatter-2048","power-up-2048","grandmaster-2048"].includes(topSlug)) {
      await page.addInitScript(() => { Math.random = () => 0; });
    }
    const url = `http://127.0.0.1:4173/portfolio/apps/${slug.split("/").map(encodeURIComponent).join("/")}/`;
    const response = await page.goto(url, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200, "page should return HTTP 200");
    assert.ok((await page.title()).trim(), "document title should exist");
    assert.ok((await page.locator("body").innerText()).trim().length > 20, "visible page content should exist");
    if (["2048-classic","2048-cyber","fibonacci-2584","gravity-2048","zen-256","blitz-2048","alchemy-2048","antimatter-2048","power-up-2048","grandmaster-2048"].includes(topSlug)) {
      const board = page.locator(".board");
      assert.ok(await board.count(), "game board should render");
      const before = await board.innerText();
      await page.keyboard.press("ArrowLeft");
      await page.waitForTimeout(150);
      await page.keyboard.press("ArrowDown");
      await page.waitForTimeout(150);
      const after = await board.innerText();
      assert.notEqual(after, before, "keyboard input should change the game board");
    } else if (topSlug === "-eleanors-ridge") {
      await page.locator("#sample").click();
      assert.match(await page.locator("#stats").innerText(), /Rows/i);
      assert.match(await page.locator("#findings").innerText(), /duplicate row/i);
      await page.locator("#file").setInputFiles({name:"qa.csv",mimeType:"text/csv",buffer:Buffer.from('<img src=x onerror=alert(1)>,Amount\n<script>alert(2)</script>,10')});
      assert.equal(await page.locator("#preview img, #preview script").count(), 0, "CSV values must be escaped in preview");
      await page.waitForFunction(() => document.querySelector("#preview")?.innerText.includes("<script>alert(2)</script>"));
      assert.ok((await page.locator("#preview").innerText()).includes("<script>alert(2)</script>"));
      const [download] = await Promise.all([page.waitForEvent("download"), page.locator("#export").click()]);
      assert.match(download.suggestedFilename(), /eleanor-ridge-audit/);
    } else if (topSlug === "infernoxbt1") {
      await page.locator("#baseInput").fill("héllo 🌍");
      await page.locator("#baseEncode").click();
      assert.equal(await page.locator("#baseOut").innerText(), "aMOpbGxvIPCfjI0=", "Base64 should encode UTF-8");
      await page.locator("#baseInput").fill("aMOpbGxvIPCfjI0=");
      await page.locator("#baseDecode").click();
      assert.equal(await page.locator("#baseOut").innerText(), "héllo 🌍", "Base64 should decode UTF-8");
      await page.locator("#urlInput").fill("hello world/a?b=c");
      await page.locator("#urlEncode").click();
      assert.equal(await page.locator("#urlOut").innerText(), "hello%20world%2Fa%3Fb%3Dc");
      await page.locator("#jwtInput").fill("eyJhbGciOiJub25lIn0.eyJzdWIiOiJxYSIsImFkbWluIjpmYWxzZX0.x");
      await page.locator("#jwtRun").click();
      assert.match(await page.locator("#jwtOut").innerText(), /"sub": "qa"/);
      assert.match(await page.locator("#jwtStatus").innerText(), /NOT verified/);
      await page.locator("#uuidCount").selectOption("5");
      await page.locator("#uuidRun").click();
      const generatedUuids = (await page.locator("#uuidOut").innerText()).trim().split("\n");
      assert.equal(generatedUuids.length, 5, "UUID generator should create requested count");
      assert.ok(generatedUuids.every(id => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)), "generated values must be UUID v4");
      await page.locator("#hashInput").fill("abc");
      await page.locator("#hashRun").click();
      await page.waitForFunction(() => document.querySelector("#hashOut")?.textContent.length === 64);
      assert.equal(await page.locator("#hashOut").innerText(), "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad", "SHA-256 should match the known abc digest");
   } else if (topSlug === "option-sandbox") {
      await page.locator("#type").selectOption("call");
      await page.locator("#side").selectOption("short");
      await page.locator("#calc").click();
      const metricValues = async () => page.locator("#metrics .stat").evaluateAll(nodes => Object.fromEntries(nodes.map(node => [node.querySelector("small")?.textContent.trim(), node.querySelector("b")?.textContent.trim()])));
      let metrics = await metricValues();
      assert.equal(metrics["Max profit"], "$500.00", "short-call max profit must be limited to premium received");
      assert.equal(metrics["Max loss"], "Unlimited", "short-call max loss must remain unlimited");
      await page.locator("#type").selectOption("put");
      await page.locator("#side").selectOption("short");
      await page.locator("#strike").fill("100");
      await page.locator("#premium").fill("5");
      await page.locator("#calc").click();
      metrics = await metricValues();
      assert.equal(metrics["Max profit"], "$500.00", "short-put max profit must be limited to premium received");
      assert.equal(metrics["Max loss"], "$9500.00", "short-put max loss must reflect strike less premium");
    } else if (topSlug === "json-formatter") {
      await page.locator("#inp").fill('{"b":2,"a":1}');
      await page.locator("#fmt").click();
      assert.match(await page.locator("#out").innerText(), /"b"/);
      assert.match(await page.locator("#out").innerText(), /"a"/);
      await page.locator("#min").click();
      assert.ok((await page.locator("#out").innerText()).length > 0);
    } else if (topSlug === "regex-tester") {
      await page.locator("#pat").fill("\\bcat\\b");
      await page.locator("#text").fill("cat dog cat");
      await page.locator("#repl").fill("fox");
      assert.match(await page.locator("#summary").innerText(), /2 matches/);
      assert.match(await page.locator("#replaceOut").innerText(), /fox dog fox/);
    } else if (topSlug === "cron-builder") {
      await page.locator("#f0").fill("15");
      assert.match(await page.locator("#expr").innerText(), /^15\s/);
      assert.ok((await page.locator("#runs").innerText()).length > 0, "next-run preview should render");
    } else if (topSlug === "api-inspector") {
      await page.locator("#sample").click();
      assert.match(await page.locator("#statusBadge").innerText(), /200/);
      await page.locator("#sampleErr").click();
      assert.match(await page.locator("#statusBadge").innerText(), /404/);
      await page.locator("#gen").click();
      assert.ok((await page.locator("#body").innerText()).length > 0, "mock body should be generated");
    } else if (topSlug === "invoice-generator") {
      await page.locator("#client").fill("QA Customer");
      await page.locator("#addItem").click();
      assert.match(await page.locator("#preview").innerText(), /QA Customer/);
      assert.ok(await page.locator("#items input").count() >= 6, "line-item editor should add a row");
    } else if (topSlug === "quote-builder") {
      await page.locator("#customer").fill("QA Customer");
      await page.locator("#addLabor").click();
      await page.locator("#addMat").click();
      assert.match(await page.locator("#preview").innerText(), /QA Customer/);
      assert.ok((await page.locator("#preview").innerText()).length > 80, "quote preview should calculate");
    } else if (topSlug === "lead-tracker") {
      await page.locator("#demo").click();
      assert.ok((await page.locator("#board").innerText()).length > 40, "demo leads should populate the pipeline");
      await page.locator("#search").fill("QA-no-match");
      assert.doesNotMatch(await page.locator("#board").innerText(), /Alvarez residence/);
      await page.locator("#search").fill("");
      assert.ok((await page.locator("#stats").innerText()).length > 0, "pipeline metrics should render");
    } else if (topSlug === "timestamp-notes") {
      await page.locator("#manualTime").fill("12:34");
      await page.locator("#manualBtn").click();
      await page.locator("#noteText").fill("QA timestamp note");
      await page.locator("#addBtn").click();
      assert.match(await page.locator("#noteList").innerText(), /QA timestamp note/);
      assert.match(await page.locator("#noteList").innerText(), /12:34/);
    } else if (topSlug === "institutional-13f-intelligence") {
      const priorXml = '<edgarSubmission><formData><informationTable><infoTable><nameOfIssuer>ACME CORP</nameOfIssuer><titleOfClass>COM</titleOfClass><cusip>000000001</cusip><value>1000</value><shrsOrPrnAmt><sshPrnamt>100</sshPrnamt><sshPrnamtType>SH</sshPrnamtType></shrsOrPrnAmt></infoTable></informationTable></formData></edgarSubmission>';
      const currentCsv = 'issuer,class,cusip,value,quantity\nACME CORP,COM,000000001,1600,150';
      await page.locator("#priorFile").setInputFiles({name:"prior.xml",mimeType:"application/xml",buffer:Buffer.from(priorXml)});
      await page.locator("#currentFile").setInputFiles({name:"current.csv",mimeType:"text/csv",buffer:Buffer.from(currentCsv)});
      await page.locator("#analyze").click();
      await page.waitForFunction(() => document.querySelector("#rows")?.innerText.includes("ACME CORP") || document.querySelector("#status")?.textContent.length > 0);
      assert.match(await page.locator("#status").innerText(), /Comparison complete/);
      assert.match(await page.locator("#rows").innerText(), /ACME CORP/);
      assert.match(await page.locator("#rows").innerText(), /increased/);
      assert.match(await page.locator("#nCurrent").innerText(), /1/);
      const [download] = await Promise.all([page.waitForEvent("download"), page.locator("#export").click()]);
      assert.match(download.suggestedFilename(), /13f-comparison\.csv/);
    } else if (topSlug === "compound-wealth-simulator") {
      await page.locator("#initial").fill("10000");
      await page.locator("#monthly").fill("500");
      await page.locator("#years").fill("10");
      await page.locator("#run").click();
      assert.doesNotMatch(await page.locator("#p50").innerText(), /^—$/);
      assert.match(await page.locator("#status").innerText(), /Simulation complete/);
      assert.ok(await page.locator("canvas").count(), "percentile chart should render");
    } else if (topSlug === "portfolio-risk-decomposer") {
      await page.locator("#sample").click();
      assert.match(await page.locator("#vol").innerText(), /%/);
      assert.match(await page.locator("#results").innerText(), /SPY/);
      assert.match(await page.locator("#status").innerText(), /observations analyzed/);
    } else if (topSlug === "dcf-scenario-builder") {
      await page.locator("#calc").click();
      assert.doesNotMatch(await page.locator("#value").innerText(), /^—$/);
      assert.match(await page.locator("#scenarios").innerText(), /Bear/);
      await page.locator("#terminal").fill("12");
      await page.locator("#calc").click();
      assert.match(await page.locator("#status").innerText(), /terminal growth below WACC/);
    } else if (topSlug === "options-filing-lens") {
      await page.locator("#demo").click();
      await page.locator("#run").click();
      assert.match(await page.locator("#out").innerText(), /Board_Shakeup|M&A_Push/);
      assert.match(await page.locator("#out").innerText(), /2026/);
    } else if (topSlug === "manager-network-graph") {
      await page.locator("#demo").click();
      await page.locator("#run").click();
      assert.match(await page.locator("#out").innerText(), /Owner earnings/);
      assert.match(await page.locator("#out").innerText(), /ROIC/);
    } else if (topSlug === "institutional-portfolio-concentration") {
      await page.locator("#demo").click();
      await page.locator("#run").click();
      assert.match(await page.locator("#out").innerText(), /Days to liquidate/);
      assert.match(await page.locator("#out").innerText(), /ABCD/);
    } else if (topSlug === "filing-quality-auditor") {
      await page.locator("#demo").click();
      await page.locator("#run").click();
      assert.match(await page.locator("#out").innerText(), /IDS/);
      assert.match(await page.locator("#out").innerText(), /SPY/);
    } else if (topSlug === "13f-historical-replay") {
      await page.locator("#demo").click();
      await page.locator("#run").click();
      assert.match(await page.locator("#out").innerText(), /Delisted history/);
      assert.match(await page.locator("#out").innerText(), /DEAD/);
    } else if (topSlug === "margin-calculator") {
      await page.locator("#cost").fill("100");
      await page.locator("#price").fill("200");
      await page.locator("#fees").fill("10");
      await page.locator("#quantity").fill("2");
      assert.match(await page.locator("#profit").innerText(), /90/);
      assert.match(await page.locator("#margin").innerText(), /45\.0%/);
      assert.match(await page.locator("#breakEven").innerText(), /110/);
      assert.match(await page.locator("#totalProfit").innerText(), /180/);
      const [download] = await Promise.all([page.waitForEvent("download"), page.locator("#export").click()]);
      assert.match(download.suggestedFilename(), /margin-analysis\.csv/);
    } else if (slug === "productivity-apps/applytrack") {
      await page.locator("#company").fill("QA Company");
      await page.locator("#role").fill("QA Role");
      await page.locator("#status").selectOption("Interview");
      await page.locator("#save").click();
      assert.match(await page.locator("#rows").innerText(), /QA Company/);
      await page.reload({ waitUntil: "domcontentloaded" });
      assert.match(await page.locator("#rows").innerText(), /QA Company/, "application should persist after reload");
      const [download] = await Promise.all([page.waitForEvent("download"), page.locator("#export").click()]);
      assert.match(download.suggestedFilename(), /applytrack-applications\.csv/);
    } else if (["statistical-arbitrage-sandbox","cointegration-workbench","momentum-research-engine","volatility-forecast-lab","walk-forward-backtester"].includes(topSlug)) {
      await page.locator("#run").click();
      assert.doesNotMatch(await page.locator("#primary").innerText(), /^—$/, "demo calculation should produce a metric");
      assert.doesNotMatch(await page.locator("#secondary").innerText(), /Input error/, "demo CSV should validate");
      assert.ok((await page.locator("#preview").innerHTML()).length > 100, "data preview table should render");
      await page.locator("#file").setInputFiles({name:"qa.csv",mimeType:"text/csv",buffer:Buffer.from("bad,headers\\n1,2")});
      await page.locator("#run").click();
      assert.match(await page.locator("#primary").innerText(), /Input error/, "invalid schema should show a validation error");
    } else if (["insider-cluster-intelligence","13f-amendment-forensics","supply-chain-revenue-attribution","short-interest-squeeze-monitor","cross-fund-capital-flow-momentum"].includes(topSlug)) {
      await page.locator("#run").click();
      assert.doesNotMatch(await page.locator("#primary").innerText(), /^—$/, "demo calculation should produce a metric");
      assert.doesNotMatch(await page.locator("#secondary").innerText(), /Input error/, "demo CSV should validate");
      assert.ok((await page.locator("#preview").innerHTML()).length > 100, "data preview table should render");
      await page.locator("#file").setInputFiles({name:"qa.csv",mimeType:"text/csv",buffer:Buffer.from("bad,headers\\n1,2")});
      await page.locator("#run").click();
      assert.match(await page.locator("#primary").innerText(), /Input error/, "invalid schema should show a validation error");
    } else {
      // General interaction probe: exercise one safe visible control and one editable field where present.
      const editable = page.locator('input[type="text"]:not([readonly]):not([disabled]), input[type="search"]:not([readonly]):not([disabled]), input[type="number"]:not([readonly]):not([disabled]), textarea:not([readonly]):not([disabled])').first();
      if (await editable.count()) {
        const type = await editable.getAttribute("type");
        await editable.fill(type === "number" ? "2" : "QA interaction");
      }
      const safeButton = page.locator("button:visible:enabled").filter({ hasText: /run|start|play|load sample|load demo|format|validate|preview|generate|randomize|surprise me/i }).first();
      if (await safeButton.count()) await safeButton.click();
      const range = page.locator('input[type="range"]:visible').first();
      if (await range.count()) await range.evaluate(el => { const min=Number(el.min||0), max=Number(el.max||100); el.value=String(min+(max-min)/2); el.dispatchEvent(new Event("input",{bubbles:true})); el.dispatchEvent(new Event("change",{bubbles:true})); });
      const canvas = page.locator("canvas:visible").first();
      if (await canvas.count()) {
        const box = await canvas.boundingBox();
        if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      }
    }
    assert.equal(errors.length, 0, `uncaught browser errors: ${errors.join(" | ")}`);
    pass(topSlug, "loads and interaction probe passed");
  } catch (e) { fail(slug, e); }
  finally { await page.close(); }
}

// Responsive overflow audit on each standalone page.
for (const slug of pages) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  try {
    await page.goto(`http://127.0.0.1:4173/portfolio/apps/${slug.split("/").map(encodeURIComponent).join("/")}/`, { waitUntil: "domcontentloaded" });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    if (overflow > 24) fail(`${slug} mobile layout`, `horizontal overflow is ${overflow}px`);
  } catch (e) { fail(`${slug} mobile layout`, e); }
  finally { await page.close(); }
}

await browser.close();
console.log(`Advanced browser QA: ${pages.length - failures.filter(x => !x.name.includes("mobile layout")).length}/${pages.length} app interactions passed; ${failures.length} total failures`);
if (failures.length) {
  console.error(JSON.stringify(failures, null, 2));
  process.exit(1);
}
