import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const durationMs = Number(process.argv[2] ?? 24000);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on("pageerror", (error) => console.error("PAGEERROR", error.message));

await page.goto(`${base}/`, { waitUntil: "networkidle" });

const started = Date.now();
let previous = "";
const timeline = [];
let maxActive = 0;

while (Date.now() - started < durationMs) {
  const snapshot = await page.evaluate(() => {
    const slots = Array.from(document.querySelectorAll(".constellation-slot"));
    const active = slots.find((slot) => !slot.classList.contains("is-static"));
    return {
      total: slots.length,
      constellation: active?.getAttribute("data-constellation") ?? "",
      slot: active?.getAttribute("data-slot") ?? "",
      phase: active?.getAttribute("data-phase") ?? "",
    };
  });

  maxActive = Math.max(maxActive, snapshot.total);

  const key = `${snapshot.constellation}|${snapshot.slot}|${snapshot.phase}`;
  if (key !== previous && snapshot.phase) {
    previous = key;
    timeline.push({ at: Date.now() - started, ...snapshot });
    console.log(`${String(Date.now() - started).padStart(6)}ms`, key);
  }

  await page.waitForTimeout(80);
}

console.log("max slots in DOM:", maxActive);
console.log(
  "sequence:",
  timeline
    .filter((item) => item.phase === "draw")
    .map((item) => `${item.constellation}@${item.slot}`)
    .join(" -> ")
);

await browser.close();
