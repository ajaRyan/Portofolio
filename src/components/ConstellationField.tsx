"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type AnimationEvent,
  type CSSProperties,
} from "react";
import { CONSTELLATIONS } from "@/app/constellations";
import { SLOTS, type ConstellationSlot } from "@/app/constellationsCoordinate";

const ORDER = ["orion", "crux", "lyra"];
const DRAW_MS = 3000;
const HOLD_DURATION = "1.8s";
const GAP_DURATION = "0.8s";
const MIN_ERASE_DURATION = 0.001;

type Phase = "idle" | "draw" | "hold" | "erase" | "gap";
type Mode = "pending" | "animated" | "static" | "debug";

interface EdgeGeometry {
  key: string;
  d: string;
  dur: number;
  delay: number;
}

interface StarGeometry {
  name: string;
  x: number;
  y: number;
}

interface Geometry {
  edges: EdgeGeometry[];
  stars: StarGeometry[];
}

interface EraseOverride {
  from: number;
  dur: number;
  delay: number;
}

function buildGeometry(key: string): Geometry {
  const constellation = CONSTELLATIONS[key];

  const stars = Object.entries(constellation.stars).map(([name, [x, y]]) => ({
    name,
    x,
    y,
  }));

  const lengths = constellation.edges.map(([from, to]) => {
    const [x1, y1] = constellation.stars[from];
    const [x2, y2] = constellation.stars[to];
    return Math.hypot(x2 - x1, y2 - y1);
  });

  const totalLength = lengths.reduce((sum, length) => sum + length, 0) || 1;
  const drawSeconds = DRAW_MS / 1000;
  let cursor = 0;

  const edges = constellation.edges.map(([from, to], index) => {
    const [x1, y1] = constellation.stars[from];
    const [x2, y2] = constellation.stars[to];
    const dur = (lengths[index] / totalLength) * drawSeconds;
    const delay = cursor;
    cursor += dur;

    return {
      key: `${from}-${to}`,
      d: `M ${x1} ${y1} L ${x2} ${y2}`,
      dur,
      delay,
    };
  });

  return { edges, stars };
}

function slotStyle(slot: ConstellationSlot): CSSProperties {
  return {
    "--slot-x": slot.x,
    "--slot-y": slot.y,
    "--slot-size": `${slot.size}px`,
    "--slot-mobile-x": slot.mobileX ?? slot.x,
    "--slot-mobile-y": slot.mobileY ?? slot.y,
  } as CSSProperties;
}

function edgeStyle(
  edge: EdgeGeometry,
  override?: EraseOverride
): CSSProperties {
  const style: Record<string, string | number> = {
    "--dur": `${edge.dur}s`,
    "--delay": `${edge.delay}s`,
  };

  if (override) {
    style["--erase-from"] = override.from;
    style["--erase-dur"] = `${override.dur}s`;
    style["--erase-delay"] = `${override.delay}s`;
  }

  return style as CSSProperties;
}

function ConstellationSvg({
  geometry,
  labels,
  overrides,
}: {
  geometry: Geometry;
  labels: boolean;
  overrides?: EraseOverride[] | null;
}) {
  return (
    <svg
      className="constellation-svg"
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <g className="constellation-glow">
        {geometry.edges.map((edge, index) => (
          <path
            key={`glow-${edge.key}`}
            className="constellation-edge constellation-edge--glow"
            d={edge.d}
            pathLength={1}
            data-glow="true"
            style={edgeStyle(edge, overrides?.[index])}
          />
        ))}
      </g>
      <g>
        {geometry.edges.map((edge, index) => (
          <path
            key={edge.key}
            className="constellation-edge"
            d={edge.d}
            pathLength={1}
            style={edgeStyle(edge, overrides?.[index])}
          />
        ))}
      </g>
      <g className="constellation-stars">
        {geometry.stars.map((star) => (
          <g key={star.name}>
            <circle
              className="constellation-star"
              cx={star.x}
              cy={star.y}
              r={1.6}
            />
            {labels && (
              <text
                className="constellation-label"
                x={star.x + 2.4}
                y={star.y - 2.2}
              >
                {star.name}
              </text>
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}

export function ConstellationField() {
  const [mode, setMode] = useState<Mode>("pending");
  const [phase, setPhase] = useState<Phase>("idle");
  const [overrides, setOverrides] = useState<EraseOverride[] | null>(null);
  const [index, setIndex] = useState(0);
  const [slotIndex, setSlotIndex] = useState(0);

  const phaseRef = useRef<Phase>("idle");
  const startedAtRef = useRef(0);
  const endedRef = useRef(0);
  const indexRef = useRef(0);
  const slotIndexRef = useRef(0);

  const geometries = useMemo(() => ORDER.map(buildGeometry), []);
  const geometry = geometries[index];
  const slot = SLOTS[slotIndex];

  const geometryRef = useRef(geometry);
  geometryRef.current = geometry;

  const enterPhase = (next: Phase) => {
    phaseRef.current = next;
    startedAtRef.current = performance.now();
    endedRef.current = 0;
    setPhase(next);
  };

  const beginDraw = (next: boolean) => {
    let nextIndex = indexRef.current;
    let nextSlot = slotIndexRef.current;

    if (next) {
      nextIndex = (indexRef.current + 1) % ORDER.length;
      nextSlot =
        (slotIndexRef.current + 1 + (nextIndex % (SLOTS.length - 1))) %
        SLOTS.length;
    }

    indexRef.current = nextIndex;
    slotIndexRef.current = nextSlot;
    setIndex(nextIndex);
    setSlotIndex(nextSlot);
    setOverrides(null);
    enterPhase("draw");
  };

  const skipToErase = () => {
    if (phaseRef.current === "hold") {
      setOverrides(null);
      enterPhase("erase");
      return;
    }
    if (phaseRef.current !== "draw") return;

    const elapsed = (performance.now() - startedAtRef.current) / 1000;
    const next = geometryRef.current.edges.map((edge) => {
      const progress = Math.min(
        1,
        Math.max(0, (elapsed - edge.delay) / edge.dur)
      );

      if (progress >= 1) return { from: 0, dur: edge.dur, delay: 0 };
      if (progress <= 0) {
        return { from: 1, dur: MIN_ERASE_DURATION, delay: 0 };
      }
      return { from: 1 - progress, dur: edge.dur, delay: 0 };
    });

    setOverrides(next);
    enterPhase("erase");
  };

  const beginDrawRef = useRef(beginDraw);
  beginDrawRef.current = beginDraw;
  const skipToEraseRef = useRef(skipToErase);
  skipToEraseRef.current = skipToErase;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("debug") === "1") {
      setMode("debug");
      return;
    }

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setMode(query.matches ? "static" : "animated");

    sync();
    query.addEventListener("change", sync);

    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (mode !== "animated") return;
    beginDrawRef.current(false);
  }, [mode]);

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    const name = event.animationName;

    if (name === "constellation-hold") {
      if (phaseRef.current === "hold") {
        setOverrides(null);
        enterPhase("erase");
      }
      return;
    }

    if (name === "constellation-gap") {
      if (phaseRef.current === "gap") {
        beginDrawRef.current(true);
      }
      return;
    }

    if (name !== "constellation-draw" && name !== "constellation-erase") {
      return;
    }

    const target = event.target as SVGPathElement;
    if (target.dataset.glow === "true") return;

    endedRef.current += 1;
    if (endedRef.current !== geometryRef.current.edges.length) return;

    if (name === "constellation-draw" && phaseRef.current === "draw") {
      enterPhase("hold");
    } else if (name === "constellation-erase" && phaseRef.current === "erase") {
      enterPhase("gap");
    }
  };

  const isStaticView = mode === "static" || mode === "debug";
  const isAnimated = mode === "animated" && phase !== "idle";

  const phaseClass =
    phase === "draw"
      ? "is-drawing"
      : phase === "hold"
        ? "is-drawing is-holding"
        : phase === "erase"
          ? "is-erasing"
          : phase === "gap"
            ? "is-gap"
            : "";

  return (
    <div
      className={`constellation-layer${mode === "debug" ? " is-debug" : ""}`}
      aria-hidden="true"
    >
      {mode === "debug" && <div className="constellation-debug-grid" />}

      {isStaticView &&
        ORDER.map((key, index) => (
          <div
            key={key}
            className="constellation-slot is-static"
            style={slotStyle(SLOTS[index])}
          >
            <ConstellationSvg
              geometry={geometries[index]}
              labels={mode === "debug"}
            />
          </div>
        ))}

      {isAnimated && (
        <div
          key={`${ORDER[index]}-${slotIndex}`}
          className={`constellation-slot ${phaseClass}`}
          data-constellation={ORDER[index]}
          data-slot={slot.id}
          data-phase={phase}
          style={
            {
              ...slotStyle(slot),
              "--hold-duration": HOLD_DURATION,
              "--gap-duration": GAP_DURATION,
            } as CSSProperties
          }
          onAnimationEnd={handleAnimationEnd}
        >
          <ConstellationSvg
            geometry={geometry}
            labels={false}
            overrides={overrides}
          />
          <span key={phase} className="constellation-timer" />
        </div>
      )}

      {mode === "debug" && (
        <div className="constellation-debug-slots">
          {SLOTS.map((item) => (
            <div
              key={item.id}
              className="constellation-debug-slot"
              style={slotStyle(item)}
            >
              <span>{item.id}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
