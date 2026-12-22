"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type AnimationEvent,
  type CSSProperties,
} from "react";
import { CONSTELLATIONS } from "@/app/constellations";
import { SLOTS, type ConstellationSlot } from "@/app/constellationsCoordinate";

const ORDER = ["orion", "crux", "lyra"];
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

type Mode = "animated" | "static" | "debug";
type Status = "entering" | "visible" | "leaving";
type SvgVariant = "base" | "beam";

interface EdgeGeometry {
  key: string;
  d: string;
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

interface Target {
  index: number;
  slotIndex: number;
}

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getTrue() {
  return true;
}

function getServerFalse() {
  return false;
}

function subscribeNoop() {
  return () => {};
}

function getDebugParam() {
  return new URLSearchParams(window.location.search).get("debug") === "1";
}

function buildGeometry(key: string): Geometry {
  const constellation = CONSTELLATIONS[key];

  const stars = Object.entries(constellation.stars).map(([name, [x, y]]) => ({
    name,
    x,
    y,
  }));

  const edges = constellation.edges.map(([from, to]) => {
    const [x1, y1] = constellation.stars[from];
    const [x2, y2] = constellation.stars[to];

    return {
      key: `${from}-${to}`,
      d: `M ${x1} ${y1} L ${x2} ${y2}`,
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

function nextTarget(index: number, slotIndex: number): Target {
  const nextIndex = (index + 1) % ORDER.length;
  const nextSlot =
    (slotIndex + 1 + (nextIndex % (SLOTS.length - 1))) % SLOTS.length;

  return { index: nextIndex, slotIndex: nextSlot };
}

function ConstellationSvg({
  geometry,
  variant,
  labels = false,
}: {
  geometry: Geometry;
  variant: SvgVariant;
  labels?: boolean;
}) {
  return (
    <svg
      className={`constellation-svg constellation-svg--${variant}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      {variant === "beam" && (
        <g className="constellation-glow">
          {geometry.edges.map((edge) => (
            <path
              key={`glow-${edge.key}`}
              className="constellation-edge constellation-edge--glow"
              d={edge.d}
            />
          ))}
        </g>
      )}
      <g>
        {geometry.edges.map((edge) => (
          <path key={edge.key} className="constellation-edge" d={edge.d} />
        ))}
      </g>
      <g>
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

function ConstellationAnimator({ geometries }: { geometries: Geometry[] }) {
  const [status, setStatus] = useState<Status>("entering");
  const [index, setIndex] = useState(0);
  const [slotIndex, setSlotIndex] = useState(0);

  const statusRef = useRef<Status>("entering");
  const indexRef = useRef(0);
  const slotIndexRef = useRef(0);
  const targetRef = useRef<Target | null>(null);
  const activeSectionRef = useRef<Element | null>(null);
  const pendingAdvanceRef = useRef(false);

  const geometry = geometries[index];
  const slot = SLOTS[slotIndex];

  const beginLeave = useCallback(() => {
    if (statusRef.current !== "visible") return;

    targetRef.current = nextTarget(indexRef.current, slotIndexRef.current);
    statusRef.current = "leaving";
    setStatus("leaving");
  }, []);

  const trigger = useCallback(() => {
    if (statusRef.current === "visible") {
      beginLeave();
      return;
    }

    pendingAdvanceRef.current = true;
  }, [beginLeave]);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section")
    );
    if (sections.length === 0) return;

    const initialCenter = window.innerHeight / 2;
    const initialSection = sections.find((section) => {
      const rect = section.getBoundingClientRect();
      return rect.top <= initialCenter && rect.bottom >= initialCenter;
    });
    if (initialSection) activeSectionRef.current = initialSection;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            !entry.isIntersecting &&
            entry.target === activeSectionRef.current
          ) {
            activeSectionRef.current = null;
          }
        }

        const entering = entries.filter(
          (entry) =>
            entry.isIntersecting &&
            entry.target !== activeSectionRef.current
        );
        if (entering.length === 0) return;

        const center = window.innerHeight / 2;
        const chosen = entering.reduce((best, entry) => {
          const bestRect = best.boundingClientRect;
          const rect = entry.boundingClientRect;
          const bestDistance = Math.abs(
            bestRect.top + bestRect.height / 2 - center
          );
          const distance = Math.abs(rect.top + rect.height / 2 - center);
          return distance < bestDistance ? entry : best;
        });

        activeSectionRef.current = chosen.target;
        trigger();
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    for (const section of sections) observer.observe(section);

    return () => observer.disconnect();
  }, [trigger]);

  const handleAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    const name = event.animationName;

    if (name === "constellation-beam-spin") {
      if (statusRef.current === "visible") beginLeave();
      return;
    }

    if (name === "constellation-fade-out") {
      if (statusRef.current !== "leaving") return;

      const target = targetRef.current;
      if (!target) return;

      indexRef.current = target.index;
      slotIndexRef.current = target.slotIndex;
      setIndex(target.index);
      setSlotIndex(target.slotIndex);
      statusRef.current = "entering";
      setStatus("entering");
      return;
    }

    if (name === "constellation-fade-in") {
      if (statusRef.current !== "entering") return;

      statusRef.current = "visible";
      setStatus("visible");

      if (pendingAdvanceRef.current) {
        pendingAdvanceRef.current = false;
        beginLeave();
      }
    }
  };

  const fadeClass =
    status === "leaving"
      ? "constellation-fade is-leaving"
      : status === "entering"
        ? "constellation-fade is-entering"
        : "constellation-fade";

  return (
    <div
      className="constellation-slot"
      data-constellation={ORDER[index]}
      data-slot={slot.id}
      data-status={status}
      style={slotStyle(slot)}
      onAnimationEnd={handleAnimationEnd}
    >
      <div
        key={`${ORDER[index]}-${slotIndex}`}
        className={fadeClass}
      >
        <ConstellationSvg geometry={geometry} variant="base" />
        <div className="constellation-beam">
          <ConstellationSvg geometry={geometry} variant="beam" />
        </div>
      </div>
    </div>
  );
}

export function ConstellationField() {
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    getTrue,
    getServerFalse
  );
  const debug = useSyncExternalStore(
    subscribeNoop,
    getDebugParam,
    getServerFalse
  );
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerFalse
  );

  const mode: Mode = debug ? "debug" : reducedMotion ? "static" : "animated";
  const geometries = useMemo(() => ORDER.map(buildGeometry), []);

  if (!hydrated) {
    return <div className="constellation-layer" aria-hidden="true" />;
  }

  return (
    <div
      className={`constellation-layer${debug ? " is-debug" : ""}`}
      aria-hidden="true"
    >
      {debug && <div className="constellation-debug-grid" />}

      {(mode === "static" || mode === "debug") &&
        ORDER.map((key, index) => (
          <div
            key={key}
            className="constellation-slot is-static"
            style={slotStyle(SLOTS[index])}
          >
            <ConstellationSvg
              geometry={geometries[index]}
              variant="base"
              labels={mode === "debug"}
            />
          </div>
        ))}

      {mode === "animated" && <ConstellationAnimator geometries={geometries} />}

      {debug && (
        <div className="constellation-debug-slots">
          {SLOTS.map((slot) => (
            <div
              key={slot.id}
              className="constellation-debug-slot"
              style={slotStyle(slot)}
            >
              <span>{slot.id}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
