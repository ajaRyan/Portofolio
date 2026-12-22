import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const theme = process.argv[2] ?? "dark";
const prefix = process.argv[3] ?? "beam";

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

await page.waitForSelector('.constellation-slot[data-status="visible"]', {
  timeout: 8000,
});
await page.waitForTimeout(500);
await page.evaluate(() => {
  document
    .querySelector("#projects")
    ?.scrollIntoView({ behavior: "instant", block: "center" });
});

await page.waitForFunction(
  () => {
    const slot = document.querySelector(
      '.constellation-slot[data-status="visible"]'
    );
    return slot?.getAttribute("data-constellation") === "crux";
  },
  { timeout: 4000 }
);
await page.waitForTimeout(1200);
const file = `screenshots/${prefix}-scroll-next-${theme}.png`;
await page.screenshot({ path: file });
console.log(file);

await browser.close();
