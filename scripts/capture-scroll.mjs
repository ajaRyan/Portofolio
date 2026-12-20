import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const theme = process.argv[2] ?? "dark";
const prefix = process.argv[3] ?? "stage4";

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
await page.waitForTimeout(600);

await page.evaluate(() => {
  document
    .querySelector("#projects")
    ?.scrollIntoView({ behavior: "instant", block: "center" });
});

await page.waitForSelector(".constellation-slot.is-erasing", { timeout: 3000 });
await page.waitForTimeout(400);
await page.screenshot({ path: `screenshots/${prefix}-skip-erase-${theme}.png` });
console.log(`screenshots/${prefix}-skip-erase-${theme}.png`);

await page.waitForSelector(".constellation-slot.is-drawing", { timeout: 10000 });
await page.waitForSelector(".constellation-slot.is-holding", { timeout: 6000 });
await page.screenshot({ path: `screenshots/${prefix}-next-hold-${theme}.png` });
console.log(`screenshots/${prefix}-next-hold-${theme}.png`);

await browser.close();
