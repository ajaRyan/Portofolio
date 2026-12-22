import { chromium } from "playwright";

const base = process.env.BASE_URL ?? "http://localhost:3100";
const browser = await chromium.launch();

async function audit(theme, viewport, options = {}) {
  const reduced = options.reducedMotion === "reduce";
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

  if (reduced) {
    await page.waitForSelector(".constellation-slot.is-static", {
      timeout: 8000,
    });
    await page.waitForTimeout(500);
    const staticAudit = await page.evaluate(() => {
      const layer = document.querySelector(".constellation-layer");
      const slots = Array.from(
        layer?.querySelectorAll(".constellation-slot") ?? []
      );
      const edges = Array.from(
        layer?.querySelectorAll(".constellation-edge") ?? []
      );
      const stars = Array.from(
        layer?.querySelectorAll(".constellation-star") ?? []
      );
      return {
        slots: slots.length,
        staticSlots: slots.filter((slot) =>
          slot.classList.contains("is-static")
        ).length,
        beams: layer?.querySelectorAll(".constellation-beam").length ?? 0,
        edgeAnimationNames: [
          ...new Set(edges.map((edge) => getComputedStyle(edge).animationName)),
        ],
        edgeOpacities: [
          ...new Set(edges.map((edge) => getComputedStyle(edge).opacity)),
        ],
        starOpacities: [
          ...new Set(stars.map((star) => getComputedStyle(star).opacity)),
        ],
      };
    });
    await page.evaluate(() => {
      document
        .querySelector("#projects")
        ?.scrollIntoView({ behavior: "instant", block: "center" });
    });
    await page.waitForTimeout(1000);
    const staticAfterScroll = await page.evaluate(
      () =>
        document.querySelectorAll(".constellation-slot.is-static").length
    );
    await context.close();
    return {
      theme,
      viewport,
      staticAudit,
      staticAfterScroll,
      errors,
    };
  }

  await page.waitForSelector('.constellation-slot[data-status="visible"]', {
    timeout: 8000,
  });

  const cdp = await context.newCDPSession(page);
  const windowObject = await cdp.send("Runtime.evaluate", {
    expression: "window",
  });
  const { listeners } = await cdp.send("DOMDebugger.getEventListeners", {
    objectId: windowObject.result.objectId,
  });

  const rafBefore = await page.evaluate(() => window.__rafCount);
  const angleBefore = await page.evaluate(() => {
    const beam = document.querySelector(".constellation-beam");
    return beam
      ? getComputedStyle(beam).getPropertyValue("--constellation-beam-angle")
      : "";
  });
  await page.waitForTimeout(1400);
  const rafDuringSweep = await page.evaluate(
    (before) => window.__rafCount - before,
    rafBefore
  );
  const angleAfter = await page.evaluate(() => {
    const beam = document.querySelector(".constellation-beam");
    return beam
      ? getComputedStyle(beam).getPropertyValue("--constellation-beam-angle")
      : "";
  });

  const audit = await page.evaluate(() => {
    const layer = document.querySelector(".constellation-layer");
    const hole = document.querySelector(".bg-layer--hole");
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
      .map(
        (element) =>
          `${element.tagName.toLowerCase()}.${element.getAttribute("class") ?? ""}`
      );
    const animations = (active?.getAnimations({ subtree: true }) ?? []).map(
      (animation) => animation.animationName
    );
    const activeStyle = active ? getComputedStyle(active) : null;
    const fade = active?.querySelector(".constellation-fade");
    const beam = active?.querySelector(".constellation-beam");
    const beamStyle = beam ? getComputedStyle(beam) : null;
    const glowGroup = active?.querySelector(".constellation-glow");
    return {
      slots: slots.length,
      activeSlots: slots.filter(
        (slot) => !slot.classList.contains("is-static")
      ).length,
      svgs: layer?.querySelectorAll("svg").length ?? 0,
      elements: elements.length,
      visualEffects: visualEffects.length,
      willChange,
      animations: [...new Set(animations)],
      slotWidth: active
        ? Number.parseFloat(activeStyle.width).toFixed(1)
        : null,
      slotOpacity: active ? Number(activeStyle.opacity).toFixed(3) : null,
      fadeWillChange: fade ? getComputedStyle(fade).willChange : null,
      beamAnimation: beamStyle ? beamStyle.animationName : null,
      glowDisplay: glowGroup ? getComputedStyle(glowGroup).display : null,
      aboveHole: hole
        ? Boolean(
            hole.compareDocumentPosition(layer) &
              Node.DOCUMENT_POSITION_FOLLOWING
          )
        : null,
    };
  });

  const scrollListeners = listeners.filter(
    (listener) => listener.type === "scroll"
  ).length;

  await context.close();
  return {
    theme,
    viewport,
    ...audit,
    windowScrollListeners: scrollListeners,
    rafCallsDuringSweep: rafDuringSweep,
    beamAngleBefore: angleBefore,
    beamAngleAfter: angleAfter,
    errors,
  };
}

const reports = [];
reports.push(await audit("dark", { width: 1920, height: 1080 }));
reports.push(await audit("light", { width: 1920, height: 1080 }));
reports.push(await audit("dark", { width: 768, height: 1024 }));
reports.push(await audit("dark", { width: 390, height: 844 }));
reports.push(await audit("light", { width: 390, height: 844 }));
reports.push(
  await audit("dark", { width: 1920, height: 1080 }, { reducedMotion: "reduce" })
);

for (const report of reports) {
  console.log(JSON.stringify(report));
}

await browser.close();
