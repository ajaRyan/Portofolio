import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
page.on("pageerror", (error) => console.error("PAGEERROR", error.message));
page.on("console", (message) => {
  if (message.type() === "error") console.error("CONSOLE", message.text());
});

const readState = () =>
  page.evaluate(() => {
    const slot = document.querySelector(".constellation-slot:not(.is-static)");
    if (!slot) return { constellation: "none", slot: "none", phase: "idle" };
    return {
      constellation: slot.getAttribute("data-constellation") ?? "",
      slot: slot.getAttribute("data-slot") ?? "",
      phase: slot.getAttribute("data-phase") ?? "",
    };
  });

async function waitFor(label, predicate, timeout = 12000) {
  const deadline = Date.now() + timeout;
  let last = null;
  while (Date.now() < deadline) {
    last = await readState();
    if (predicate(last)) return last;
    await page.waitForTimeout(60);
  }
  throw new Error(`Timed out waiting for ${label}; last=${JSON.stringify(last)}`);
}

const started = Date.now();
const elapsed = () => `${Date.now() - started}ms`;

await page.goto(`${base}/`, { waitUntil: "networkidle" });

const initial = await waitFor(
  "initial Orion draw",
  (state) => state.phase === "draw" && state.constellation === "orion"
);
console.log("initial:", initial.constellation, "@", initial.slot, "@", elapsed());

await waitFor("hold", (state) => state.phase === "hold");
console.log("hold:", elapsed());
await waitFor("erase", (state) => state.phase === "erase");
await waitFor("gap", (state) => state.phase === "gap");
await waitFor("idle after gap", (state) => state.phase === "idle");
console.log("idle after gap:", elapsed());
await page.waitForTimeout(600);
const idleState = await readState();
if (idleState.phase !== "idle" || idleState.constellation !== "none") {
  throw new Error(`Expected no active constellation while idle, got ${JSON.stringify(idleState)}`);
}

await page.evaluate(() => {
  document
    .querySelector("#projects")
    ?.scrollIntoView({ behavior: "instant", block: "center" });
});

const afterScroll = await waitFor("Crux draw after scroll", (state) => state.phase === "draw");
console.log("scroll to projects ->", afterScroll.constellation, "@", afterScroll.slot, "@", elapsed());
if (afterScroll.constellation !== "crux") throw new Error("Expected Crux after first scroll");
if (afterScroll.slot === initial.slot) throw new Error("Slot did not change");

await waitFor("Crux hold", (state) => state.phase === "hold");

const skipStart = Date.now();
await page.evaluate(() => {
  document
    .querySelector("#services")
    ?.scrollIntoView({ behavior: "instant", block: "center" });
});
await waitFor("erase after scrolling in hold", (state) => state.phase === "erase", 3000);
console.log("scroll during hold -> erase in", `${Date.now() - skipStart}ms`);

const afterSkip = await waitFor(
  "Lyra draw after skip",
  (state) => state.phase === "draw",
  14000
);
console.log("after hold skip ->", afterSkip.constellation, "@", afterSkip.slot, "@", elapsed());
if (afterSkip.constellation !== "lyra") throw new Error("Expected Lyra after skip");
if (afterSkip.slot === afterScroll.slot) throw new Error("Slot did not change after skip");

await page.waitForTimeout(350);
const drawSkipStart = Date.now();
await page.evaluate(() => {
  document
    .querySelector("#about")
    ?.scrollIntoView({ behavior: "instant", block: "center" });
});
await waitFor("erase after scrolling in draw", (state) => state.phase === "erase", 3000);
console.log("scroll during draw -> erase in", `${Date.now() - drawSkipStart}ms`);

const afterDrawSkip = await waitFor(
  "Orion draw after draw skip",
  (state) => state.phase === "draw",
  14000
);
console.log(
  "after draw skip ->",
  afterDrawSkip.constellation,
  "@",
  afterDrawSkip.slot,
  "@",
  elapsed()
);
if (afterDrawSkip.constellation !== "orion") throw new Error("Expected Orion after draw skip");

await browser.close();
console.log("scroll trigger check passed");
