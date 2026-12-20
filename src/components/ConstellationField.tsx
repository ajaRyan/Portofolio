"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { CONSTELLATIONS } from "@/app/constellations";
import { SLOTS, type ConstellationSlot } from "@/app/constellationsCoordinate";

const ORDER = ["orion", "crux", "lyra"];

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

function ConstellationSvg({
  geometry,
  labels,
}: {
  geometry: Geometry;
  labels: boolean;
}) {
  return (
    <svg
      className="constellation-svg"
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <g className="constellation-glow">
        {geometry.edges.map((edge) => (
          <path
            key={`glow-${edge.key}`}
            className="constellation-edge constellation-edge--glow"
            d={edge.d}
            pathLength={1}
            data-glow="true"
          />
        ))}
      </g>
      <g>
        {geometry.edges.map((edge) => (
          <path
            key={edge.key}
            className="constellation-edge"
            d={edge.d}
            pathLength={1}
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
  const [debug, setDebug] = useState(false);

  useEffect(() => {
    setDebug(new URLSearchParams(window.location.search).get("debug") === "1");
  }, []);

  const geometries = useMemo(() => ORDER.map(buildGeometry), []);

  return (
    <div
      className={`constellation-layer${debug ? " is-debug" : ""}`}
      aria-hidden="true"
    >
      {debug && <div className="constellation-debug-grid" />}

      {ORDER.map((key, index) => (
        <div
          key={key}
          className="constellation-slot is-static"
          style={slotStyle(SLOTS[index])}
        >
          <ConstellationSvg geometry={geometries[index]} labels={debug} />
        </div>
      ))}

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
