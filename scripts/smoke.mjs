import { chromium } from "playwright";
import { readdir, readFile, stat } from "node:fs/promises";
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
const portfolioHtml = await readFile("portfolio/index.html", "utf8");
const records = [...portfolioHtml.matchAll(/^\["([^"]+)","([^"]+)","([^"]+)"/gm)];
assert.ok(records.length, "Directory records missing");
const gamesCount = records.filter(r => r[3] === "Games").length;
assert.equal(pages.length, records.length + 5, `Expected ${records.length} directory app pages, 2 standalone support pages, and 3 nested productivity tools, found ${pages.length}`);
const newCalculatorSlugs = new Set(["compound-interest-lab","savings-rate-calculator","emergency-fund-planner","debt-payoff-optimizer","mortgage-affordability","bond-yield-calculator","duration-convexity-estimator","portfolio-rebalancer","position-size-calculator","risk-reward-calculator","cagr-calculator","inflation-purchasing-power","retirement-runway","tax-equivalent-yield","option-breakeven-calculator","forex-position-calculator","capital-gains-estimator","working-capital-cycle","break-even-units-planner"]);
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
    assert.equal(await cards.count(), records.length, "directory must contain one card per record");
    await page.locator('button[data-cat="Games"]').click();
    assert.equal(await cards.count(), gamesCount, "Games filter should return every Games product");
    await page.locator('button[data-cat="All"]').click();
    await page.locator("#search").fill("Margin Calculator");
    assert.equal(await cards.count(), 1, "search should isolate Margin Calculator");
    assert.match(await cards.first().innerText(), /Margin Calculator/);
    pass("portfolio directory", `${records.length} cards, category filters and search`);
  } catch (e) { fail("portfolio directory", e); }
  finally { await page.close(); }
}

for (const slug of pages) {
  // One retry per app: heavy canvas/WebGL pages can stall a single probe on a
  // busy runner; a real breakage fails both attempts and is still reported.
  let lastError = null;
  for (let attempt = 1; attempt <= 2; attempt++) {
  const page = await browser.newPage({ viewport: { width: 1365, height: 900 } });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  try {
    const url = `http://127.0.0.1:4173/portfolio/apps/${slug.split("/").map(encodeURIComponent).join("/")}/`;
    const response = await page.goto(url, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200, "page should return HTTP 200");
    assert.ok((await page.title()).trim(), "document title should exist");
    assert.ok((await page.locator("body").innerText()).trim().length > 20, "visible page content should exist");

    const topSlug = slug.split("/")[0];
    if (newCalculatorSlugs.has(topSlug)) {
      assert.equal(await page.locator("#results .result").count(), 3, "calculator should render three result metrics");
      await page.locator("#calculate").click();
      assert.equal(await page.locator("#results .result").count(), 3, "calculator should recompute results");
      await page.locator("#reset").click();
      assert.equal(await page.locator("#results .result").count(), 3, "calculator reset should recompute results");
    }
    if (topSlug === "growth-desk") {
      await page.locator("#company").fill("QA Landscaping");
      await page.locator("#product").fill("QA Job-to-Cash");
      await page.locator("#segment").selectOption("Landscaping");
      await page.locator("#stage").selectOption("Contacted");
      await page.locator("#nextDate").fill(new Date(Date.now() - 86400000).toISOString().slice(0, 10));
      await page.locator("#nextAction").fill('=HYPERLINK("https://example.com")');
      await page.locator("#prospectForm button[type=submit]").click();
      assert.equal(await page.locator("#mTotal").innerText(), "1", "prospect should be saved");
      assert.equal(await page.locator("#mContacted").innerText(), "1", "contacted stage should update metrics");
      assert.ok((await page.locator("#queue").innerText()).includes("QA Landscaping"), "due follow-up should appear in queue");
      await page.locator("#search").fill("QA Landscaping");
      assert.equal(await page.locator("#prospects tr").count(), 1, "prospect search should find saved record");
      assert.match(await page.locator("#prospects tr").innerText(), /QA Job-to-Cash/, "prospect should retain its Eleanor Ridge product");
      const [csv] = await Promise.all([page.waitForEvent("download"), page.locator("#exportCsv").click()]);
      assert.equal(csv.suggestedFilename(), "eleanor-ridge-prospects.csv");
      const csvText = await readFile(await csv.path(), "utf8");
      assert.ok(csvText.includes('"\'=HYPERLINK("'), "CSV export should neutralize spreadsheet formula injection");
      await page.locator('[data-tab="message"]').click();
      await page.locator("#mBusiness").fill("QA Landscaping");
      await page.locator("#mTrade").fill("landscaping");
      await page.locator("#mPain").fill("How do you track estimates?");
      await page.locator("#generate").click();
      assert.match(await page.locator("#mOutput").inputValue(), /QA Landscaping/);
      assert.match(await page.locator("#mOutput").inputValue(), /How do you track estimates/);
      await page.locator('[data-tab="workspace"]').click();
      await page.locator("#search").fill("QA Landscaping");
      await page.locator('[data-edit]').click();
      await page.locator("#stage").selectOption("Replied");
      await page.locator("#prospectForm button[type=submit]").click();
      assert.equal(await page.locator("#mReplies").innerText(), "1", "editing a prospect should update reply metrics");
      const [backup] = await Promise.all([page.waitForEvent("download"), page.locator("#exportJson").click()]);
      assert.equal(backup.suggestedFilename(), "eleanor-ridge-growth-desk-backup.json");
      page.once("dialog", dialog => dialog.accept());
      await page.locator("#importFile").setInputFiles({name:"growth-desk-backup.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify({version:1,records:[{id:"restored-1",company:"Restored Prospect",product:"Growth Desk",segment:"Cleaning",source:"Referral",stage:"Qualified",nextDate:"",pain:"",nextAction:""}]}))});
      await page.waitForFunction(() => document.querySelector("#mTotal")?.textContent === "1");
      assert.equal(await page.locator("#mReplies").innerText(), "0", "restoring a backup should replace prior local records");
      await page.locator("#search").fill("Restored Prospect");
      assert.equal(await page.locator("#prospects tr").count(), 1, "restored backup record should be searchable");
      pass("growth-desk", "prospect create/edit, funnel metrics, follow-up queue, search, CSV/JSON export, backup restore and message builder");
    } else if (["2048-classic","2048-cyber","fibonacci-2584","gravity-2048","zen-256","blitz-2048","alchemy-2048","antimatter-2048","power-up-2048","grandmaster-2048"].includes(topSlug)) {
      const board = page.locator(".board");
      assert.ok(await board.count(), "game board should render");
      const before = await board.innerText();
      let after = before;
      for (const key of ["ArrowLeft", "ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "ArrowDown"]) {
        await page.keyboard.press(key);
        await page.waitForTimeout(150);
        after = await board.innerText();
        if (after !== before) break;
      }
      assert.notEqual(after, before, "keyboard input should change the game board");
    } else if (topSlug === "-eleanors-ridge") {
      await page.locator("#sample").click();
      assert.match(await page.locator("#stats").innerText(), /Rows/i);
      assert.match(await page.locator("#findings").innerText(), /duplicate row/i);
      await page.locator("#file").setInputFiles({name:"qa.csv",mimeType:"text/csv",buffer:Buffer.from('<img src=x onerror=alert(1)>,Amount\n<script>alert(2)</script>,10')});
      await page.waitForFunction(() => document.querySelector("#preview")?.innerText.includes("<script>alert(2)</script>"));
      assert.equal(await page.locator("#preview img, #preview script").count(), 0, "CSV values must be escaped in preview");
      assert.ok((await page.locator("#preview").innerText()).includes("<script>alert(2)</script>"));
      const [download] = await Promise.all([page.waitForEvent("download"), page.locator("#export").click()]);
      assert.equal(download.suggestedFilename(), "frame-perfect-finds-audit.txt");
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
      await page.locator("#fName").fill("=1+1");
      await page.locator("#fContact").fill("qa@example.test");
      await page.locator("#addForm button[type='submit']").click();
      const [leadDownload] = await Promise.all([page.waitForEvent("download"), page.locator("#exportCsv").click()]);
      await leadDownload.saveAs("/tmp/lead-tracker-security.csv");
      const leadCsv = await readFile("/tmp/lead-tracker-security.csv", "utf8");
      assert.ok(leadCsv.includes("\"'=1+1\""), "CSV must neutralize spreadsheet formula initiators");
    } else if (topSlug === "job-to-cash-pilot") {
      await page.locator("#cost").fill("420");
      await page.locator("#markup").fill("45");
      await page.locator("#tax").fill("8");
      await page.locator("#deposit").fill("25");
      assert.equal(await page.locator("#subtotal").innerText(), "$609.00");
      assert.equal(await page.locator("#total").innerText(), "$657.72");
      assert.equal(await page.locator("#profit").innerText(), "$189.00");
      assert.equal(await page.locator("#depositDue").innerText(), "$164.43");
      await page.locator("#trade").fill("QA plumbing business");
      await page.locator("#process").fill("Spreadsheet and paper");
      const [pilotDownload] = await Promise.all([page.waitForEvent("download"), page.locator("#pilotForm button[type='submit']").click()]);
      assert.equal(pilotDownload.suggestedFilename(), "eleanor-ridge-pilot-introduction.txt");
      assert.match(await page.locator("#formStatus").innerText(), /not sent automatically/i);
      assert.match(await page.locator("body").innerText(), /Nothing is submitted or transmitted/);
    } else if (topSlug === "job-to-cash-suite") {
      await page.locator('[data-tab="profile"]').click();
      await page.locator("#businessName").fill("QA & Sons Service Co");
      await page.locator("#businessMonogram").fill("QA");
      await page.locator("#businessTagline").fill("Reliable work, clearly quoted <img src=x onerror=alert(1)>");
      await page.locator("#businessEmail").fill("office@qa.example.test");
      await page.locator("#businessPhone").fill("555-010-1212");
      await page.locator("#businessAddress").fill("12 Test Street, Albany, NY");
      await page.locator("#businessWebsite").fill("qa.example.test");
      await page.locator("#businessColor").fill("#2255aa");
      await page.locator("#businessForm button[type='submit']").click();
      const invalidLogoDialog = page.waitForEvent("dialog");
      await page.locator("#businessLogoFile").evaluate((input,file)=>{const bytes=Uint8Array.from(atob(file.base64),c=>c.charCodeAt(0));const transfer=new DataTransfer();transfer.items.add(new File([bytes],file.name,{type:file.type}));input.files=transfer.files;input.dispatchEvent(new Event("change",{bubbles:true}));},{name:"not-a-logo.svg",type:"image/svg+xml",base64:Buffer.from("not-an-image").toString("base64")});
      const invalidLogoAlert = await invalidLogoDialog;
      assert.match(invalidLogoAlert.message(), /PNG, JPG or WebP/, "unsupported SVG uploads should be rejected");
      await invalidLogoAlert.accept();
      assert.equal(await page.locator("#businessPreview img").count(), 0, "rejected SVG must not enter the profile");
      const logoPng = await page.screenshot({type:"png"});
      await page.locator("#businessLogoFile").evaluate((input,file)=>{const bytes=Uint8Array.from(atob(file.base64),c=>c.charCodeAt(0));const transfer=new DataTransfer();transfer.items.add(new File([bytes],file.name,{type:file.type}));input.files=transfer.files;input.dispatchEvent(new Event("change",{bubbles:true}));},{name:"qa-business-logo.png",type:"image/png",base64:logoPng.toString("base64")});
      await page.waitForFunction(() => document.querySelector("#businessLogoStatus")?.textContent.includes("optimized and saved"));
      assert.equal(await page.locator("#businessPreview img.business-logo-preview").count(), 1, "valid PNG should render in the business profile preview");
      assert.match(await page.locator("#businessPreview img").getAttribute("src"), /^data:image\/png;base64,/, "processed logo should be stored as a sanitized PNG data URL");
      assert.equal(await page.locator("#businessLogoRemove").isDisabled(), false, "saved logo should expose the remove action");
      assert.match(await page.locator("#businessPreview").innerText(), /QA & Sons Service Co/, "business profile preview should show the saved business name");
      assert.equal(await page.locator("#businessPreview img:not(.business-logo-preview)").count(), 0, "business profile preview must not create user-controlled images");
      assert.equal(await page.locator("#businessPreview .print-mark").count(), 0, "uploaded logo should replace the fallback monogram in the profile preview");
      await page.locator('[data-tab="leads"]').click();
      await page.locator("#leadName").fill("QA Service Co");
      await page.locator("#leadContact").fill("qa@example.test");
      await page.locator("#leadJob").fill("Replace water heater <img src=x onerror=alert(1)>");
      await page.locator("#leadValue").fill("250");
      await page.locator("#leadForm button[type='submit']").click();
      assert.match(await page.locator("#leadList").innerText(), /QA Service Co/);
      await page.locator('[data-action="quote-from-lead"]').first().click();
      assert.equal(await page.locator("#quoteCustomer").inputValue(), "QA Service Co", "lead details must carry into quote");
      await page.locator("#quoteCost").fill("100");
      await page.locator("#quoteMarkup").fill("50");
      await page.locator("#quoteTax").fill("8");
      await page.locator("#quoteDeposit").fill("20");
      await page.locator("#quoteForm button[type='submit']").click();
      assert.match(await page.locator("#quoteList").innerText(), /\$162\.00/, "quote should include markup and tax");
      assert.match(await page.locator("#quoteList").innerText(), /ER-QUO-1001/, "saved quote should receive a customer-facing reference number");
      await page.evaluate(() => { window.__quotePrintCalled = false; window.print = () => { window.__quotePrintCalled = true; }; });
      await page.locator('[data-action="quote-print"]').first().click();
      const quotePrint = page.locator("#quotePrintSheet");
      assert.equal(await page.evaluate(() => window.__quotePrintCalled), true, "print quote action should invoke the browser print flow");
      assert.match(await quotePrint.textContent(), /ER-QUO-1001/, "print view should include quote number");
      assert.match(await quotePrint.textContent(), /QA & Sons Service Co/, "quote should use the saved business identity");
      assert.match(await quotePrint.textContent(), /office@qa\.example\.test/, "quote should include business contact details");
      assert.match(await quotePrint.textContent(), /Reliable work, clearly quoted/, "quote should include the business tagline");
      assert.equal(await quotePrint.locator("script").count(), 0, "business identity must not inject scripts into the quote");
      assert.equal(await quotePrint.locator("img.business-logo").count(), 1, "printable quote should include the uploaded business logo");
      assert.match(await quotePrint.locator("img.business-logo").getAttribute("src"), /^data:image\/png;base64,/, "quote logo should be a sanitized PNG data URL");
      assert.match(await quotePrint.textContent(), /QA Service Co/, "print view should include customer");
      assert.match(await quotePrint.textContent(), /\$162\.00/, "print view should show calculated quote total");
      assert.match(await quotePrint.textContent(), /Customer approval/, "print view should include an approval section");
      assert.match(await quotePrint.textContent(), /<img src=x onerror=alert\(1\)>/, "hostile job markup should be escaped as text");
      assert.equal(await quotePrint.locator("img:not(.business-logo), script").count(), 0, "quote print view must not create user-controlled elements beyond the validated business logo");
      await page.locator('[data-action="quote-sent"]').first().click();
      await page.locator('[data-action="quote-accept"]').first().click();
      await page.locator('[data-action="quote-invoice"]').first().click();
      assert.match(await page.locator("#invoiceList").innerText(), /\$162\.00/, "accepted quote should become invoice");
      assert.equal(await page.locator('[data-action="quote-invoice"]').count(), 0, "one accepted quote must not create duplicate invoices");
      const recordPayment = async value => {
        const dialogPromise = page.waitForEvent("dialog");
        const clickPromise = page.locator('[data-action="invoice-payment"]').first().click();
        const dialog = await dialogPromise;
        assert.equal(dialog.type(), "prompt", "payment entry should request an amount");
        await dialog.accept(value);
        await clickPromise;
      };
      await recordPayment("32.40");
      await page.waitForFunction(() => {
        const data = JSON.parse(localStorage.getItem("eleanor-ridge-jobcash-v1"));
        return data?.invoices?.[0]?.amountPaid === 32.4 && data.invoices[0].balance === 129.6;
      });
      assert.match(await page.locator("#invoiceList").innerText(), /Received \$32\.40/, "partial payment should be recorded");
      assert.match(await page.locator("#invoiceList").innerText(), /Balance \$129\.60/, "partial payment should reduce the balance");
      assert.match(await page.locator("#kpiCollected").innerText(), /32/, "partial payment should update collected KPI");
      await page.evaluate(() => { window.__printCalled = false; window.print = () => { window.__printCalled = true; }; });
      await page.locator('[data-action="invoice-print"]').first().click();
      const partialPrint = page.locator("#invoicePrintSheet");
      assert.equal(await page.evaluate(() => window.__printCalled), true, "partial invoice print action should invoke the browser print flow");
      assert.match(await partialPrint.textContent(), /Balance due: \$129\.60/, "partial invoice print view should show remaining balance");
      assert.match(await partialPrint.textContent(), /32\.40/, "partial invoice print view should show received payment");
      assert.equal(await partialPrint.locator("script").count(), 0, "invoice must not contain injected scripts");
      assert.equal(await partialPrint.locator("img.business-logo").count(), 1, "printable invoice should include the uploaded business logo");
      assert.match(await partialPrint.textContent(), /<img src=x onerror=alert\(1\)>/, "escaped markup should remain visible as text");

      await recordPayment("129.60");
      await page.waitForFunction(() => {
        const data = JSON.parse(localStorage.getItem("eleanor-ridge-jobcash-v1"));
        return data?.invoices?.[0]?.status === "paid" && data.invoices[0].amountPaid === 162;
      });
      assert.match(await page.locator("#invoiceList .tag").innerText(), /^paid$/i, "invoice should become paid after final payment");
      assert.match(await page.locator("#kpiCollected").innerText(), /162/, "all payments should update collected KPI");
      await page.evaluate(() => { window.__printCalled = false; window.print = () => { window.__printCalled = true; }; });
      await page.locator('[data-action="invoice-print"]').first().click();
      assert.equal(await page.evaluate(() => window.__printCalled), true, "print invoice action should invoke the browser print flow");
      const printSheet = page.locator("#invoicePrintSheet");
      assert.match(await printSheet.textContent(), /ER-INV-1001/, "print view should include invoice number");
      assert.match(await printSheet.textContent(), /QA & Sons Service Co/, "invoice should use the saved business identity");
      assert.match(await printSheet.textContent(), /12 Test Street, Albany, NY/, "invoice should include the business address");
      assert.match(await printSheet.textContent(), /QA Service Co/, "print view should include customer");
      assert.match(await printSheet.textContent(), /Balance due: \$0\.00/, "paid invoice print view should show zero balance");
      assert.match(await printSheet.textContent(), /Payment history/, "print view should include payment history");
      assert.equal(await printSheet.locator("script, img").count(), 0, "print view should render user data as escaped text");

      const [backupDownload] = await Promise.all([page.waitForEvent("download"), page.locator("#exportBackup").click()]);
      await backupDownload.saveAs("/tmp/job-to-cash-backup.json");
      const backup = JSON.parse(await readFile("/tmp/job-to-cash-backup.json", "utf8"));
      assert.equal(backup.version, 1);
      assert.equal(backup.business.name, "QA & Sons Service Co", "backup should preserve the business identity");
      assert.equal(backup.business.monogram, "QA", "backup should preserve the brand monogram");
      assert.equal(backup.business.color, "#2255aa", "backup should preserve the brand accent");
      assert.match(backup.business.logoDataUrl, /^data:image\/png;base64,/, "backup should preserve the uploaded logo");
      assert.equal(backup.leads.length, 1);
      assert.equal(backup.quotes.length, 1);
      assert.equal(backup.invoices.length, 1);
      assert.equal(backup.invoices[0].payments.length, 2, "backup must preserve each payment record");
      assert.equal(backup.invoices[0].amountPaid, 162);
      await page.reload({ waitUntil: "domcontentloaded" });
      assert.match(await page.locator("#invoiceList").innerText(), /QA Service Co/, "workflow records should persist after reload");
      await page.locator('[data-tab="profile"]').click();
      assert.equal(await page.locator("#businessName").inputValue(), "QA & Sons Service Co", "business profile should persist after reload");
      assert.equal(await page.locator("#businessColor").inputValue(), "#2255aa", "brand color should persist after reload");
      assert.equal(await page.locator("#businessPreview img.business-logo-preview").count(), 1, "business logo should persist after reload");
      await page.locator("#businessLogoRemove").click();
      assert.equal(await page.locator("#businessPreview img.business-logo-preview").count(), 0, "remove logo should clear the profile preview");
      assert.equal(await page.locator("#businessLogoRemove").isDisabled(), true, "remove action should disable when no logo is saved");
      assert.equal(await page.locator("#businessPreview .print-mark").innerText(), "QA", "fallback monogram should return after logo removal");
      assert.equal(await page.locator("#businessPreview .print-mark").evaluate(el => el.style.background), "rgb(34, 85, 170)", "fallback monogram should retain the selected brand accent");
      assert.equal(JSON.parse(await page.evaluate(() => localStorage.getItem("eleanor-ridge-jobcash-v1"))).business.logoDataUrl, "", "removing the logo should persist locally");
      const restorePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
      try {
        await restorePage.goto("http://127.0.0.1:4173/portfolio/apps/job-to-cash-suite/", { waitUntil: "domcontentloaded" });
        restorePage.on("dialog", dialog => dialog.accept());
        await restorePage.locator("#importFile").setInputFiles({ name: "backup.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(backup)) });
        await restorePage.waitForFunction(() => document.querySelector("#customerList")?.innerText.includes("QA Service Co"), null, { timeout: 5000 });
        assert.match(await restorePage.locator("#customerList").innerText(), /QA Service Co/, "backup import should restore customer records");
        await restorePage.locator('[data-tab="profile"]').click();
        assert.equal(await restorePage.locator("#businessName").inputValue(), "QA & Sons Service Co", "backup import should restore the business identity");
        assert.equal(await restorePage.locator("#businessMonogram").inputValue(), "QA", "backup import should restore the brand monogram");
        assert.equal(await restorePage.locator("#businessPreview img.business-logo-preview").count(), 1, "backup import should restore the business logo");
      } finally { await restorePage.close(); }
    } else if (topSlug === "timestamp-notes") {
      await page.locator("#manualTime").fill("12:34");
      await page.locator("#manualBtn").click();
      await page.locator("#noteText").fill("QA timestamp note");
      await page.locator("#addBtn").click();
      assert.match(await page.locator("#noteList").innerText(), /QA timestamp note/);
      assert.match(await page.locator("#noteList").innerText(), /12:34/);
    } else if (topSlug === "margin-calculator") {
      await page.locator("#cost").fill("100");
      await page.locator("#price").fill("200");
      await page.locator("#fees").fill("10");
      await page.locator("#quantity").fill("2");
      assert.match(await page.locator("#profit").innerText(), /100/);
      assert.match(await page.locator("#margin").innerText(), /50\.0%/);
      assert.match(await page.locator("#markup").innerText(), /100\.0%/);
      assert.match(await page.locator("#contributionProfit").innerText(), /90/);
      assert.match(await page.locator("#breakEven").innerText(), /110/);
      assert.match(await page.locator("#totalProfit").innerText(), /180/);
      assert.match(await page.locator("#marginPrice").innerText(), /183\.33/);
      const [download] = await Promise.all([page.waitForEvent("download"), page.locator("#export").click()]);
      assert.match(download.suggestedFilename(), /margin-analysis\.csv/);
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
    pass(topSlug, attempt > 1 ? "loads and interaction probe passed on retry" : "loads and interaction probe passed");
    lastError = null;
    await page.close();
    break;
  } catch (e) {
    lastError = e;
    if (attempt < 2) console.error(`RETRY ${slug}: ${e.message || e}`);
  }
  finally { if (!page.isClosed()) await page.close(); }
  }
  if (lastError) fail(slug, lastError);
}

// Responsive overflow audit on each standalone page.
for (const slug of pages.filter(x => !x.includes("/"))) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  try {
    await page.goto(`http://127.0.0.1:4173/portfolio/apps/${encodeURIComponent(slug)}/`, { waitUntil: "domcontentloaded" });
    const audit = await page.evaluate(() => {
      const width = document.documentElement.clientWidth;
      const offenders = [...document.querySelectorAll('body *')].map(el => {
        const rect = el.getBoundingClientRect();
        return { tag: el.tagName.toLowerCase(), id: el.id, className: typeof el.className === 'string' ? el.className : '', right: Math.round(rect.right), width: Math.round(rect.width) };
      }).filter(x => x.right > width + 1).sort((a,b) => b.right-a.right).slice(0,6);
      return { overflow: document.documentElement.scrollWidth - width, offenders };
    });
    if (audit.overflow > 24) fail(slug + ' mobile layout', 'horizontal overflow is ' + audit.overflow + 'px; offenders: ' + JSON.stringify(audit.offenders));
  } catch (e) { fail(`${slug} mobile layout`, e); }
  finally { await page.close(); }
}

// Margin Calculator small-screen regression checks at narrow and standard phone widths.
for (const width of [320, 430]) {
  const page = await browser.newPage({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true });
  try {
    await page.goto('http://127.0.0.1:4173/portfolio/apps/margin-calculator/', { waitUntil: 'domcontentloaded' });
    const audit = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      results: document.querySelector('#results')?.getBoundingClientRect().width ?? 0
    }));
    assert.ok(audit.overflow <= 1, 'Margin Calculator must not horizontally overflow at ' + width + 'px; got ' + audit.overflow + 'px');
    await page.locator('#cost').fill('100');
    await page.locator('#price').fill('200');
    await page.locator('#fees').fill('10');
    assert.match(await page.locator('#contributionProfit').innerText(), /90/);
    pass('margin-calculator ' + width + 'px mobile', 'no horizontal overflow; contribution calculation works');
  } catch (e) { fail('margin-calculator ' + width + 'px mobile', e); }
  finally { await page.close(); }
}
await browser.close();
console.log(`Advanced browser QA: ${pages.length - failures.filter(x => !x.name.includes("mobile layout")).length}/${pages.length} app interactions passed; ${failures.length} total failures`);
if (failures.length) {
  console.error(JSON.stringify(failures, null, 2));
  process.exit(1);
}
