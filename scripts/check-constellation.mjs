import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
page.on("pageerror", (error) => console.error("PAGEERROR", error.message));

await page.goto(`${base}/`, { waitUntil: "networkidle" });
await page.waitForSelector('.constellation-slot[data-status="visible"]', {
  timeout: 8000,
});

const readBeam = () =>
  page.evaluate(() => {
    const slots = Array.from(document.querySelectorAll(".constellation-slot"));
    const active = slots.find((slot) => !slot.classList.contains("is-static"));
    const beam = active?.querySelector(".constellation-beam");
    const baseEdge = active?.querySelector(
      ".constellation-svg--base .constellation-edge"
    );
    const baseStar = active?.querySelector(
      ".constellation-svg--base .constellation-star"
    );
    const beamEdge = active?.querySelector(
      ".constellation-svg--beam .constellation-edge:not(.constellation-edge--glow)"
    );
    const glow = active?.querySelector(".constellation-edge--glow");
    const beamStyle = beam ? getComputedStyle(beam) : null;
    return {
      slots: slots.length,
      activeSlots: slots.filter((slot) => !slot.classList.contains("is-static"))
        .length,
      svgs: active?.querySelectorAll("svg").length ?? 0,
      constellation: active?.getAttribute("data-constellation") ?? "",
      slot: active?.getAttribute("data-slot") ?? "",
      status: active?.getAttribute("data-status") ?? "",
      angle: beamStyle?.getPropertyValue("--constellation-beam-angle") ?? "",
      animationName: beamStyle?.animationName ?? "",
      animationDuration: beamStyle?.animationDuration ?? "",
      animationTiming: beamStyle?.animationTimingFunction ?? "",
      maskImage:
        beamStyle?.maskImage || beamStyle?.webkitMaskImage || "",
      baseEdgeOpacity: baseEdge ? getComputedStyle(baseEdge).opacity : "",
      baseStarOpacity: baseStar ? getComputedStyle(baseStar).opacity : "",
      beamEdgeOpacity: beamEdge ? getComputedStyle(beamEdge).opacity : "",
      glowOpacity: glow
        ? getComputedStyle(glow.closest(".constellation-glow")).display === "none"
          ? "hidden"
          : getComputedStyle(glow).opacity
        : "",
    };
  });

const first = await readBeam();
await page.waitForTimeout(900);
const second = await readBeam();

const angle = (value) => Number.parseFloat(value) || 0;
const advanced = angle(second.angle) > angle(first.angle);
console.log(JSON.stringify({ first, second, advanced }, null, 2));

if (first.slots !== 1 || first.activeSlots !== 1) {
  throw new Error("Expected exactly one active constellation slot");
}
if (first.svgs !== 2) {
  throw new Error("Expected base and beam SVGs in the active slot");
}
if (first.constellation !== "orion" || first.slot !== "north-west") {
  throw new Error("Expected initial Orion at north-west");
}
if (first.animationName !== "constellation-beam-spin") {
  throw new Error("Beam spin animation is not running");
}
if (first.animationDuration !== "7s" || first.animationTiming !== "linear") {
  throw new Error("Expected 7s linear sweep");
}
if (!first.maskImage.includes("conic-gradient")) {
  throw new Error("Expected conic-gradient beam mask");
}
if (!advanced) {
  throw new Error("Beam angle did not advance");
}
if (Number(first.baseEdgeOpacity) !== 0.24) {
  throw new Error(`Expected 0.24 skeleton edge opacity, got ${first.baseEdgeOpacity}`);
}
if (Number(first.baseStarOpacity) !== 0.45) {
  throw new Error(`Expected 0.45 base star opacity, got ${first.baseStarOpacity}`);
}
if (Number(first.beamEdgeOpacity) !== 1) {
  throw new Error(`Expected 1 beam edge opacity, got ${first.beamEdgeOpacity}`);
}
if (first.glowOpacity !== "hidden" && Number(first.glowOpacity) !== 0.16) {
  throw new Error(`Unexpected glow opacity ${first.glowOpacity}`);
}

await browser.close();
console.log("constellation beam check passed");
