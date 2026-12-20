import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const browser = await chromium.launch();

async function audit(theme, viewport, options = {}) {
  const context = await browser.newContext({
    viewport,
    colorScheme: theme,
    reducedMotion: options.reducedMotion ?? "no-preference",
  });
  await context.addInitScript((value) => {
    localStorage.setItem("theme", value);
    const original = window.requestAnimationFrame.bind(window);
    window.__rafCount = 0;
    window.requestAnimationFrame = (callback) => {
      window.__rafCount += 1;
      return original(callback);
    };
  }, theme);

  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(`${base}/`, { waitUntil: "networkidle" });

  if (options.reducedMotion === "reduce") {
    await page.waitForTimeout(900);
    const staticAudit = await page.evaluate(() => {
      const layer = document.querySelector(".constellation-layer");
      const slots = Array.from(layer?.querySelectorAll(".constellation-slot") ?? []);
      const edges = Array.from(layer?.querySelectorAll(".constellation-edge") ?? []);
      return {
        slots: slots.length,
        activeSlots: slots.filter((slot) => !slot.classList.contains("is-static")).length,
        edgeAnimationNames: [...new Set(edges.map((edge) => getComputedStyle(edge).animationName))],
        edgeOffsets: [...new Set(edges.map((edge) => getComputedStyle(edge).strokeDashoffset))],
      };
    });
    await page.evaluate(() => {
      document.querySelector("#projects")?.scrollIntoView({ behavior: "instant", block: "center" });
    });
    await page.waitForTimeout(1200);
    const afterScroll = await page.evaluate(
      () => document.querySelectorAll(".constellation-slot.is-static").length
    );
    await context.close();
    return { theme, viewport, staticAudit, staticAfterScroll: afterScroll, errors };
  }

  await page.waitForSelector(".constellation-slot.is-holding", { timeout: 8000 });

  const cdp = await context.newCDPSession(page);
  const windowObject = await cdp.send("Runtime.evaluate", { expression: "window" });
  const { listeners } = await cdp.send("DOMDebugger.getEventListeners", {
    objectId: windowObject.result.objectId,
  });

  const rafBefore = await page.evaluate(() => window.__rafCount);
  await page.waitForTimeout(1500);
  const rafDuringHold = await page.evaluate((before) => window.__rafCount - before, rafBefore);

  const audit = await page.evaluate(() => {
    const layer = document.querySelector(".constellation-layer");
    const slots = Array.from(layer?.querySelectorAll(".constellation-slot") ?? []);
    const active = slots.find((slot) => !slot.classList.contains("is-static"));
    const elements = Array.from(layer?.querySelectorAll("*") ?? []);
    const visualEffects = elements.filter((element) => {
      const style = getComputedStyle(element);
      return (
        style.filter !== "none" ||
        style.backdropFilter !== "none" ||
        style.boxShadow !== "none" ||
        style.textShadow !== "none"
      );
    });
    const willChange = elements
      .filter((element) => getComputedStyle(element).willChange !== "auto")
      .map((element) => `${element.tagName.toLowerCase()}.${element.getAttribute("class") ?? ""}`);
    const animations = (layer?.getAnimations({ subtree: true }) ?? []).map(
      (animation) => animation.animationName
    );
    const activeStyle = active ? getComputedStyle(active) : null;
    return {
      slots: slots.length,
      activeSlots: slots.filter((slot) => !slot.classList.contains("is-static")).length,
      svgs: layer?.querySelectorAll("svg").length ?? 0,
      elements: elements.length,
      visualEffects: visualEffects.length,
      willChange,
      animations: [...new Set(animations)],
      slotWidth: active ? Number.parseFloat(activeStyle.width).toFixed(1) : null,
      slotOpacity: active ? Number(activeStyle.opacity).toFixed(3) : null,
      activeWillChange: active ? activeStyle.willChange : null,
      constraints: active ? active.querySelectorAll("path[pathlength]").length : 0,
    };
  });

  const scrollListeners = listeners.filter((listener) => listener.type === "scroll").length;

  await context.close();
  return {
    theme,
    viewport,
    ...audit,
    windowScrollListeners: scrollListeners,
    rafCallsDuringHold: rafDuringHold,
    errors,
  };
}

const reports = [];
reports.push(await audit("dark", { width: 1920, height: 1080 }));
reports.push(await audit("light", { width: 1920, height: 1080 }));
reports.push(await audit("dark", { width: 768, height: 1024 }));
reports.push(await audit("dark", { width: 390, height: 844 }));
reports.push(await audit("light", { width: 390, height: 844 }));
reports.push(await audit("dark", { width: 1920, height: 1080 }, { reducedMotion: "reduce" }));

for (const report of reports) {
  console.log(JSON.stringify(report));
}

await browser.close();
