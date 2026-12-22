import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const theme = process.argv[2] ?? "dark";
const prefix = process.argv[3] ?? "beam";
const width = Number(process.argv[4] ?? 1920);
const height = Number(process.argv[5] ?? 1080);

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width, height },
  colorScheme: theme,
});
await context.addInitScript((value) => {
  localStorage.setItem("theme", value);
}, theme);

const page = await context.newPage();
page.on("pageerror", (error) => console.error("PAGEERROR", error.message));
await page.goto(`${base}/`, { waitUntil: "networkidle" });

const captured = new Set();
const deadline = Date.now() + 30000;

while (captured.size < 3 && Date.now() < deadline) {
  const state = await page.evaluate(() => {
    const slot = document.querySelector(
      '.constellation-slot[data-status="visible"]'
    );
    return slot?.getAttribute("data-constellation") ?? "";
  });

  if (state && !captured.has(state)) {
    captured.add(state);
    await page.waitForTimeout(1200);
    const file = `screenshots/${prefix}-${theme}-${state}.png`;
    await page.screenshot({ path: file });
    console.log(file);
    continue;
  }

  await page.waitForTimeout(80);
}

if (captured.size < 3) {
  console.error(
    "Missing constellations:",
    ["orion", "crux", "lyra"].filter((key) => !captured.has(key))
  );
  process.exitCode = 1;
}

await browser.close();
