import { chromium } from "playwright";
import path from "node:path";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const outDir = path.join(process.cwd(), "screenshots");
const debug = process.argv.includes("--debug");
const prefix = process.argv.find((arg) => arg.startsWith("--prefix="))?.slice(9) ?? "constellation";

const targets = [
  { name: "desktop", width: 1920, height: 1080 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];

const themes = ["dark", "light"];

const browser = await chromium.launch();

for (const theme of themes) {
  for (const target of targets) {
    const context = await browser.newContext({
      viewport: { width: target.width, height: target.height },
      colorScheme: theme,
      reducedMotion: "no-preference",
    });
    await context.addInitScript((value) => {
      localStorage.setItem("theme", value);
    }, theme);

    const page = await context.newPage();
    const url = `${base}/${debug ? "?debug=1" : ""}`;
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForTimeout(1200);

    const file = path.join(
      outDir,
      `${prefix}${debug ? "-debug" : ""}-${theme}-${target.name}.png`
    );
    await page.screenshot({ path: file });
    console.log(file);
    await context.close();
  }
}

await browser.close();
