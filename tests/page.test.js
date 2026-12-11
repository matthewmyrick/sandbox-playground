const { chromium } = require("playwright");
const path = require("path");

(async () => {
  let browser;
  try {
    browser = await chromium.launch();
    const page = await browser.newPage();
    await page.goto("file://" + path.resolve(__dirname, "../site/index.html"));
    const h1 = (await page.textContent("h1")).trim();
    if (h1 !== "Sandbox playground") throw new Error("unexpected h1: " + h1);
    await page.click("text=Count");
    await page.click("text=Count");
    const count = (await page.textContent("#count")).trim();
    if (count !== "2") throw new Error("expected count 2, got " + count);
    console.log("ok");
    await browser.close();
  } catch (e) {
    console.error("FAIL: " + e.message);
    if (browser) await browser.close().catch(() => {});
    process.exit(1);
  }
})();
