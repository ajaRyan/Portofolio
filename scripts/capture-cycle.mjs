import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const theme = process.argv[2] ?? "dark";
const prefix = process.argv[3] ?? "stage3";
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
const deadline = Date.now() + 40000;

while (captured.size < 3 && Date.now() < deadline) {
  const state = await page.evaluate(() => {
    const slot = document.querySelector(
      ".constellation-slot:not(.is-static)"
    );
    return {
      constellation: slot?.getAttribute("data-constellation") ?? "",
      phase: slot?.getAttribute("data-phase") ?? "",
    };
  });

  if (
    state.phase === "hold" &&
    state.constellation &&
    !captured.has(state.constellation)
  ) {
    captured.add(state.constellation);
    const file = `screenshots/${prefix}-${theme}-${state.constellation}.png`;
    await page.screenshot({ path: file });
    console.log(file);
    continue;
  }

  await page.waitForTimeout(100);
}

if (captured.size < 3) {
  console.error("Missing constellations:", ["orion", "crux", "lyra"].filter((key) => !captured.has(key)));
  process.exitCode = 1;
}

await browser.close();
