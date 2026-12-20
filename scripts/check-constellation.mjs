import { chromium } from "playwright";

const theme = process.argv[2] ?? "dark";
const base = process.env.BASE_URL ?? "http://localhost:3100";
const prefix = process.argv[3] ?? "stage2";

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  colorScheme: theme,
});
await context.addInitScript((value) => {
  localStorage.setItem("theme", value);
}, theme);

const page = await context.newPage();
page.on("pageerror", (error) => console.error("PAGEERROR", error.message));

await page.goto(`${base}/`, { waitUntil: "networkidle" });
await page.waitForSelector(".constellation-slot.is-drawing", { timeout: 8000 });
const start = Date.now();

await page.waitForTimeout(1000);
await page.screenshot({ path: `screenshots/${prefix}-draw-${theme}.png` });
console.log(
  "draw @1s offsets:",
  await page.$$eval(".constellation-edge:not([data-glow])", (nodes) =>
    nodes.map((node) => getComputedStyle(node).strokeDashoffset)
  )
);

await page.waitForSelector(".is-holding", { timeout: 8000 });
console.log("hold at", Date.now() - start, "ms");
await page.waitForTimeout(400);
await page.screenshot({ path: `screenshots/${prefix}-hold-${theme}.png` });
console.log(
  "hold offsets:",
  await page.$$eval(".constellation-edge:not([data-glow])", (nodes) =>
    nodes.map((node) => getComputedStyle(node).strokeDashoffset)
  )
);

await page.waitForSelector(".is-erasing", { timeout: 8000 });
console.log("erase at", Date.now() - start, "ms");
await page.waitForTimeout(900);
await page.screenshot({ path: `screenshots/${prefix}-erase-${theme}.png` });

await page.waitForSelector(".is-gap", { timeout: 8000 });
console.log("gap at", Date.now() - start, "ms");
await page.screenshot({ path: `screenshots/${prefix}-gap-${theme}.png` });

await page.waitForSelector(".is-drawing", { timeout: 8000 });
console.log("redraw at", Date.now() - start, "ms");

await browser.close();
