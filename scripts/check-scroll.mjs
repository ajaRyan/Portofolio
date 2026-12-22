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
    const slots = Array.from(document.querySelectorAll(".constellation-slot"));
    const active = slots.find((slot) => !slot.classList.contains("is-static"));
    return {
      total: slots.length,
      constellation: active?.getAttribute("data-constellation") ?? "",
      slot: active?.getAttribute("data-slot") ?? "",
      status: active?.getAttribute("data-status") ?? "idle",
    };
  });

async function waitFor(label, predicate, timeout = 6000) {
  const deadline = Date.now() + timeout;
  let last = null;
  while (Date.now() < deadline) {
    last = await readState();
    if (predicate(last)) return last;
    await page.waitForTimeout(50);
  }
  throw new Error(`Timed out waiting for ${label}; last=${JSON.stringify(last)}`);
}

async function scrollTo(selector) {
  await page.evaluate((target) => {
    document
      .querySelector(target)
      ?.scrollIntoView({ behavior: "instant", block: "center" });
  }, selector);
}

await page.goto(`${base}/`, { waitUntil: "networkidle" });

const initial = await waitFor(
  "initial Orion visible",
  (state) => state.status === "visible" && state.constellation === "orion"
);
console.log("initial:", initial.constellation, "@", initial.slot);
if (initial.slot !== "north-west") throw new Error("Expected north-west initial slot");
if (initial.total !== 1) throw new Error("Expected one active constellation");

await page.waitForTimeout(500);
let started = Date.now();
await scrollTo("#projects");
await waitFor("leave after scroll", (state) => state.status === "leaving", 1500);
console.log("scroll to projects -> leaving in", Date.now() - started, "ms");
const afterProjects = await waitFor(
  "Crux visible",
  (state) => state.status === "visible" && state.constellation !== initial.constellation,
  3000
);
console.log(
  "scroll ->",
  afterProjects.constellation,
  "@",
  afterProjects.slot,
  "in",
  Date.now() - started,
  "ms"
);
if (afterProjects.constellation !== "crux") throw new Error("Expected Crux");
if (afterProjects.slot === initial.slot) throw new Error("Slot did not change");
if (afterProjects.total !== 1) throw new Error("Expected one active constellation");

await page.waitForTimeout(500);
started = Date.now();
await scrollTo("#services");
await waitFor("leave after services scroll", (state) => state.status === "leaving", 1500);
console.log("scroll to services -> leaving in", Date.now() - started, "ms");
const afterServices = await waitFor(
  "Lyra visible",
  (state) => state.status === "visible" && state.constellation !== afterProjects.constellation,
  3000
);
console.log(
  "scroll ->",
  afterServices.constellation,
  "@",
  afterServices.slot,
  "in",
  Date.now() - started,
  "ms"
);
if (afterServices.constellation !== "lyra") throw new Error("Expected Lyra");
if (afterServices.slot === afterProjects.slot) throw new Error("Slot did not change");

await page.waitForTimeout(500);
started = Date.now();
await scrollTo("#about");
await waitFor("leave after about scroll", (state) => state.status === "leaving", 1500);
await scrollTo("#skills");

const reconciling = await waitFor(
  "pending advance after transition",
  (state) =>
    state.status === "leaving" && state.constellation !== afterServices.constellation,
  3000
);
console.log(
  "scroll during transition -> reconciled",
  reconciling.constellation,
  "@",
  reconciling.slot,
  "in",
  Date.now() - started,
  "ms"
);
const final = await waitFor(
  "settled after pending advance",
  (state) =>
    state.status === "visible" &&
    state.constellation !== afterServices.constellation &&
    state.constellation !== reconciling.constellation,
  3000
);
console.log("settled:", final.constellation, "@", final.slot);
if (final.constellation === reconciling.constellation) {
  throw new Error("Pending advance did not finish");
}
if (final.total !== 1) throw new Error("Expected one active constellation");
for (const state of [afterProjects, afterServices, reconciling, final]) {
  const previous =
    state === afterProjects
      ? initial
      : state === afterServices
        ? afterProjects
        : state === reconciling
          ? afterServices
          : reconciling;
  if (state.slot === previous.slot || state.constellation === previous.constellation) {
    throw new Error("Constellation or slot repeated");
  }
}

await browser.close();
console.log("scroll trigger check passed");
