"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";

const SCENE_SEED = 0x5eed1a7;
const VIEWBOX_WIDTH = 1200;
const VIEWBOX_HEIGHT = 900;
const DESKTOP_STARS = 84;
const MOBILE_STARS = 32;

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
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

function inHeroTextArea(x: number, y: number) {
  return x > 8 && x < 92 && y > 10 && y < 58;
}

function createStars(count: number) {
  const random = createRandom(SCENE_SEED);

  return Array.from({ length: count }, () => {
    let x = 0;
    let y = 0;

    for (let attempt = 0; attempt < 10; attempt += 1) {
      x = between(random, 2, 98);
      y = between(random, 4, 96);
      if (!inHeroTextArea(x, y) || random() < 0.24) break;
    }

    return {
      x: Number(x.toFixed(2)),
      y: Number(y.toFixed(2)),
      radius: Number(between(random, 0.7, 1.8).toFixed(2)),
      opacity: Number(between(random, 0.45, 1).toFixed(2)),
    };
  });
}

export function ParallaxBackground() {
  const [starCount, setStarCount] = useState(DESKTOP_STARS);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const sync = () => setStarCount(query.matches ? MOBILE_STARS : DESKTOP_STARS);

    sync();
    query.addEventListener("change", sync);

    return () => query.removeEventListener("change", sync);
  }, []);

  const stars = useMemo(() => createStars(starCount), [starCount]);

  return (
    <div className="bg-scene" aria-hidden="true">
      <div className="bg-layer bg-layer--stars" data-layer="stars" data-speed="0.03">
        <svg
          className="bg-sky"
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          focusable="false"
        >
          {stars.map((star, index) => (
            <circle
              key={index}
              className="bg-star"
              cx={(star.x / 100) * VIEWBOX_WIDTH}
              cy={(star.y / 100) * VIEWBOX_HEIGHT}
              r={star.radius}
              style={{ "--star-opacity": star.opacity } as CSSProperties}
            />
          ))}
        </svg>
      </div>
      <div className="bg-layer bg-layer--nodes" data-layer="nodes" data-speed="0.08" />
      <div className="bg-layer bg-layer--hole" data-layer="hole" data-speed="0.13" />
    </div>
  );
}
