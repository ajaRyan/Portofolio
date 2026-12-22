import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const targetAppearances = Number(process.argv[2] ?? 4);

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
      status: active?.getAttribute("data-status") ?? "",
    };
  });

await page.goto(`${base}/`, { waitUntil: "networkidle" });
const started = Date.now();
const appearances = [];
let lastVisibleKey = "";
let maxSlots = 0;
const deadline = Date.now() + 36000;

while (appearances.length < targetAppearances && Date.now() < deadline) {
  const state = await readState();
  maxSlots = Math.max(maxSlots, state.total);

  if (state.status === "visible") {
    const key = `${state.constellation}@${state.slot}`;
    if (key !== lastVisibleKey) {
      lastVisibleKey = key;
      const at = Date.now() - started;
      appearances.push({ at, ...state });
      console.log(`${String(at).padStart(6)}ms ${key}`);
      if (appearances.length > 1) {
        const previous = appearances[appearances.length - 2];
        if (previous.constellation === state.constellation) {
          throw new Error("Constellation repeated on next appearance");
        }
        if (previous.slot === state.slot) {
          throw new Error("Slot repeated on next appearance");
        }
      }
    }
  }

  await page.waitForTimeout(60);
}

console.log("sequence:", appearances.map((a) => `${a.constellation}@${a.slot}`).join(" -> "));
console.log("max slots in DOM:", maxSlots);

if (appearances.length < targetAppearances) {
  throw new Error(`Only observed ${appearances.length} appearances`);
}
if (maxSlots !== 1) throw new Error(`Expected one slot in DOM, got ${maxSlots}`);
const expected = ["orion@north-west", "crux@south-east", "lyra@north-west", "orion@east-mid"];
for (let i = 0; i < expected.length; i += 1) {
  const actual = `${appearances[i].constellation}@${appearances[i].slot}`;
  if (actual !== expected[i]) {
    throw new Error(`Expected ${expected[i]} at step ${i + 1}, got ${actual}`);
  }
}

await browser.close();
console.log("constellation cycle check passed");
