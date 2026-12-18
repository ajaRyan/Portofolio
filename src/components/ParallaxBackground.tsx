"use client";

import { useEffect, useRef } from "react";

// Fixed seed keeps the skyline identical across reloads.
const SCENE_SEED = 0x5eed1a7;

const LAYER_NAMES = ["far", "mid", "near"] as const;
type LayerName = (typeof LAYER_NAMES)[number];

interface Point {
  x: number;
  y: number;
}

interface ItemOptions {
  left: number;
  top: number;
  width: number;
  height: number;
  anchor: "center" | "bottom";
  svg: SVGSVGElement;
}

function createRandom(seed: number) {
  let state = seed >>> 0;

  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function between(random: () => number, min: number, max: number) {
  return min + random() * (max - min);
}

function createUseSvg(symbolId: string, viewBox: string, className: string) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", className);
  svg.setAttribute("viewBox", viewBox);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");

  const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
  use.setAttribute("href", `#${symbolId}`);
  use.setAttribute("width", "100%");
  use.setAttribute("height", "100%");
  svg.appendChild(use);

  return svg;
}

function setMotion(
  svg: SVGSVGElement,
  random: () => number,
  minSeconds: number,
  maxSeconds: number
) {
  svg.style.setProperty(
    "--motion-duration",
    `${between(random, minSeconds, maxSeconds).toFixed(2)}s`
  );
  svg.style.setProperty(
    "--motion-delay",
    `-${between(random, 0, maxSeconds).toFixed(2)}s`
  );
}

function appendItem(layer: HTMLDivElement, options: ItemOptions) {
  const item = document.createElement("span");
  item.className =
    options.anchor === "bottom" ? "bg-item bg-item--bottom" : "bg-item";
  item.style.left = `${options.left.toFixed(2)}%`;
  item.style.top = `${options.top.toFixed(2)}%`;
  item.style.width = `${Math.round(options.width)}px`;
  item.style.height = `${Math.round(options.height)}px`;
  item.appendChild(options.svg);
  layer.appendChild(item);
}

function buildFarLayer(
  layer: HTMLDivElement,
  random: () => number,
  mobile: boolean,
  width: number,
  height: number
) {
  const nodeCount = mobile ? 7 : 12;
  const packetCount = mobile ? 4 : 9;
  const nodes: Point[] = [];

  for (let index = 0; index < nodeCount; index += 1) {
    const x = between(random, 6, 94);
    const y = between(random, 14, 62);
    nodes.push({ x, y });

    const size = between(random, mobile ? 10 : 14, mobile ? 16 : 24);
    const svg = createUseSvg(
      "bg-symbol-node",
      "0 0 32 32",
      "bg-shape bg-shape--node"
    );
    setMotion(svg, random, 8, 16);

    appendItem(layer, {
      left: x,
      top: y,
      width: size,
      height: size,
      anchor: "center",
      svg,
    });
  }

  for (let index = 0; index < packetCount; index += 1) {
    const start = nodes[index % nodes.length];
    const hop = 1 + Math.floor(random() * 2);
    const end = nodes[(index + hop) % nodes.length];
    const svg = createUseSvg(
      "bg-symbol-packet",
      "0 0 16 16",
      "bg-shape bg-shape--packet"
    );
    svg.style.setProperty(
      "--travel-x",
      `${(((end.x - start.x) / 100) * width).toFixed(1)}px`
    );
    svg.style.setProperty(
      "--travel-y",
      `${(((end.y - start.y) / 100) * height * 1.12).toFixed(1)}px`
    );
    setMotion(svg, random, 6, 14);

    const size = mobile ? 10 : 14;
    appendItem(layer, {
      left: start.x,
      top: start.y,
      width: size,
      height: size,
      anchor: "center",
      svg,
    });
  }
}

function buildMidLayer(
  layer: HTMLDivElement,
  random: () => number,
  mobile: boolean
) {
  const rackCount = mobile ? 5 : 10;

  for (let index = 0; index < rackCount; index += 1) {
    const x =
      (((index + 0.5 + (random() - 0.5) * 0.5) / rackCount) * 100);
    const top = between(random, 52, 82);
    const width = between(random, mobile ? 26 : 38, mobile ? 46 : 64);
    const height = between(random, mobile ? 70 : 100, mobile ? 130 : 190);
    const svg = createUseSvg(
      "bg-symbol-server-rack",
      "0 0 48 96",
      "bg-shape bg-shape--rack"
    );
    setMotion(svg, random, 9, 18);

    appendItem(layer, {
      left: x,
      top,
      width,
      height,
      anchor: "bottom",
      svg,
    });
  }
}

function buildNearLayer(
  layer: HTMLDivElement,
  random: () => number,
  mobile: boolean
) {
  const buildingCount = mobile ? 8 : 18;

  for (let index = 0; index < buildingCount; index += 1) {
    const x =
      (((index + 0.5 + (random() - 0.5) * 0.55) / buildingCount) * 100);
    const top = between(random, 88, 95);
    const width = between(random, mobile ? 30 : 46, mobile ? 70 : 100);
    const height = between(random, mobile ? 70 : 110, mobile ? 180 : 260);
    const svg = createUseSvg(
      "bg-symbol-building",
      "0 0 100 200",
      "bg-shape bg-shape--building"
    );
    setMotion(svg, random, 16, 30);

    appendItem(layer, {
      left: x,
      top,
      width,
      height,
      anchor: "bottom",
      svg,
    });
  }
}

function buildScene(
  layers: Record<LayerName, HTMLDivElement>,
  random: () => number,
  mobile: boolean
) {
  for (const name of LAYER_NAMES) {
    layers[name].replaceChildren();
  }

  const width = window.innerWidth;
  const height = window.innerHeight;

  buildFarLayer(layers.far, random, mobile, width, height);
  buildMidLayer(layers.mid, random, mobile);
  buildNearLayer(layers.near, random, mobile);
}

export function ParallaxBackground() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const farRef = useRef<HTMLDivElement>(null);
  const midRef = useRef<HTMLDivElement>(null);
  const nearRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = sceneRef.current;
    const far = farRef.current;
    const mid = midRef.current;
    const near = nearRef.current;

    if (!scene || !far || !mid || !near) return;

    const layers: Record<LayerName, HTMLDivElement> = { far, mid, near };
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let resizeTimer: ReturnType<typeof setTimeout> | undefined;
    let active = true;

    const syncParallax = () => {
      frame = 0;
      if (!active) return;

      if (motionQuery.matches) {
        for (const name of LAYER_NAMES) {
          layers[name].style.transform = "translate3d(0, 0, 0)";
        }
        return;
      }

      const scrollY = window.scrollY;
      for (const name of LAYER_NAMES) {
        const layer = layers[name];
        const speed = Number(layer.dataset.speed) || 0;
        layer.style.transform = `translate3d(0, ${(-scrollY * speed).toFixed(2)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (frame === 0) {
        frame = requestAnimationFrame(syncParallax);
      }
    };

    const scheduleSync = () => {
      if (frame === 0) {
        frame = requestAnimationFrame(syncParallax);
      }
    };

    const setup = () => {
      buildScene(layers, createRandom(SCENE_SEED), window.innerWidth < 640);
      scheduleSync();
    };

    const onResize = () => {
      if (resizeTimer !== undefined) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(setup, 200);
    };

    setup();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    motionQuery.addEventListener("change", setup);

    return () => {
      active = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", setup);
      if (frame !== 0) cancelAnimationFrame(frame);
      if (resizeTimer !== undefined) clearTimeout(resizeTimer);
    };
  }, []);

  return (
    <div ref={sceneRef} className="bg-scene" aria-hidden="true">
      <svg className="bg-symbols" aria-hidden="true" focusable="false">
        <defs>
          <symbol id="bg-symbol-server-rack" viewBox="0 0 48 96">
            <rect
              x="6"
              y="2"
              width="36"
              height="92"
              rx="3"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            {[12, 28, 44, 60, 76].map((y) => (
              <g key={y}>
                <rect
                  x="11"
                  y={y}
                  width="26"
                  height="7"
                  rx="1"
                  fill="var(--bg-scene-window)"
                />
                <circle cx="37" cy={y + 3.5} r="1.4" fill="currentColor" />
              </g>
            ))}
          </symbol>

          <symbol id="bg-symbol-building" viewBox="0 0 100 200">
            <path d="M4 200V34h92v166Z" fill="currentColor" />
            <path
              d="M18 50h14v16H18zm25 0h14v16H43zm25 0h14v16H68zM18 82h14v16H18zm25 0h14v16H43zm25 0h14v16H68zM18 114h14v16H18zm25 0h14v16H43zm25 0h14v16H68zM18 146h14v16H18zm25 0h14v16H43zm25 0h14v16H68z"
              fill="var(--bg-scene-window)"
            />
          </symbol>

          <symbol id="bg-symbol-node" viewBox="0 0 32 32">
            <circle
              cx="16"
              cy="16"
              r="6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle cx="16" cy="16" r="2.2" fill="currentColor" />
            <path
              d="M16 1v6M16 25v6M1 16h6M25 16h6"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </symbol>

          <symbol id="bg-symbol-packet" viewBox="0 0 16 16">
            <path d="M8 0 16 8 8 16 0 8Z" fill="currentColor" />
            <path d="M8 3 13 8 8 13 3 8Z" fill="var(--bg-scene-window)" />
          </symbol>
        </defs>
      </svg>

      <div
        ref={farRef}
        className="bg-layer bg-layer--far"
        data-layer="far"
        data-speed="0.04"
      />
      <div
        ref={midRef}
        className="bg-layer bg-layer--mid"
        data-layer="mid"
        data-speed="0.1"
      />
      <div
        ref={nearRef}
        className="bg-layer bg-layer--near"
        data-layer="near"
        data-speed="0.18"
      />
    </div>
  );
}
