import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const targetDraws = Number(process.argv[2] ?? 5);
const sections = [
  "#projects",
  "#services",
  "#about",
  "#skills",
  "#experience",
  "#contact",
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on("pageerror", (error) => console.error("PAGEERROR", error.message));

const readState = () =>
  page.evaluate(() => {
    const slots = Array.from(document.querySelectorAll(".constellation-slot"));
    const active = slots.find((slot) => !slot.classList.contains("is-static"));
    return {
      total: slots.length,
      constellation: active?.getAttribute("data-constellation") ?? "",
      slot: active?.getAttribute("data-slot") ?? "",
      phase: active?.getAttribute("data-phase") ?? "idle",
    };
  });

await page.goto(`${base}/`, { waitUntil: "networkidle" });

const draws = [];
let lastDrawKey = "";
let lastScrollAt = 0;
let sectionIndex = 0;
let maxSlots = 0;
const deadline = Date.now() + 75000;

while (draws.length < targetDraws && Date.now() < deadline) {
  const state = await readState();
  maxSlots = Math.max(maxSlots, state.total);

  if (state.phase === "draw") {
    const key = `${state.constellation}@${state.slot}`;
    if (key !== lastDrawKey) {
      lastDrawKey = key;
      draws.push(key);
      console.log(`draw ${draws.length}: ${key}`);
      if (draws.length > 1) {
        const [previousConstellation, previousSlot] = draws[draws.length - 2].split("@");
        const [constellation, slot] = key.split("@");
        if (slot === previousSlot) throw new Error("Slot repeated on next draw");
        if (
          constellation ===
          previousConstellation
        ) {
          throw new Error("Constellation repeated on next draw");
        }
      }
    }
  }

  const canScroll =
    state.phase === "hold" || state.phase === "idle" || state.phase === "draw";
  if (canScroll && Date.now() - lastScrollAt > 1400) {
    const selector = sections[sectionIndex % sections.length];
    sectionIndex += 1;
    await page.evaluate((target) => {
      document
        .querySelector(target)
        ?.scrollIntoView({ behavior: "instant", block: "center" });
    }, selector);
    lastScrollAt = Date.now();
  }

  await page.waitForTimeout(80);
}

console.log("draw sequence:", draws.join(" -> "));
console.log("max slots in DOM:", maxSlots);

if (draws.length < targetDraws) {
  throw new Error(`Only observed ${draws.length} draws`);
}

await browser.close();
