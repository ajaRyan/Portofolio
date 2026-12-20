"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { ConstellationField } from "./ConstellationField";

const SCENE_SEED = 0x5eed1a7;
const VIEWBOX_WIDTH = 1200;
const VIEWBOX_HEIGHT = 900;
const DESKTOP_STARS = 84;
const MOBILE_STARS = 32;
const DESKTOP_NODES = 14;
const MOBILE_NODES = 8;
const DESKTOP_PARTICLES = 3;
const MOBILE_PARTICLES = 2;
const HOLE_DESKTOP = { x: 960, y: 300 };
const HOLE_MOBILE = { x: 700, y: 145 };

interface Star {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  duration: number;
  delay: number;
}

interface StarNode {
  id: number;
  x: number;
  y: number;
  radius: number;
  opacity: number;
}

interface Edge {
  a: number;
  b: number;
}

interface Particle {
  radius: number;
  angle: number;
  duration: number;
  delay: number;
  size: number;
  direction: "normal" | "reverse";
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
    let percentX = 0;
    let percentY = 0;

    for (let attempt = 0; attempt < 10; attempt += 1) {
      percentX = between(random, 2, 98);
      percentY = between(random, 4, 96);
      if (!inHeroTextArea(percentX, percentY) || random() < 0.24) break;
    }

    return {
      x: (percentX / 100) * VIEWBOX_WIDTH,
      y: (percentY / 100) * VIEWBOX_HEIGHT,
      radius: Number(between(random, 0.7, 1.8).toFixed(2)),
      opacity: Number(between(random, 0.45, 1).toFixed(2)),
      duration: Number(between(random, 4, 9).toFixed(2)),
      delay: Number(between(random, 0, 9).toFixed(2)),
    };
  });
}

function createNodes(count: number) {
  const random = createRandom(SCENE_SEED ^ 0x9e3779b9);

  return Array.from({ length: count }, (_, id) => {
    let percentX = 0;
    let percentY = 0;

    for (let attempt = 0; attempt < 10; attempt += 1) {
      percentX = between(random, 7, 93);
      percentY = between(random, 12, 88);
      if (!inHeroTextArea(percentX, percentY) || random() < 0.22) break;
    }

    return {
      id,
      x: (percentX / 100) * VIEWBOX_WIDTH,
      y: (percentY / 100) * VIEWBOX_HEIGHT,
      radius: Number(between(random, 2.8, 4.2).toFixed(2)),
      opacity: Number(between(random, 0.75, 1).toFixed(2)),
    };
  });
}

function createEdges(nodes: StarNode[], mobile: boolean) {
  const maxDistance = mobile ? 430 : 350;
  const limit = mobile ? 10 : 20;
  const seen = new Set<string>();
  const edges: Edge[] = [];

  for (const node of nodes) {
    const nearest = nodes
      .filter((other) => other.id !== node.id)
      .map((other) => ({
        id: other.id,
        distance: Math.hypot(node.x - other.x, node.y - other.y),
      }))
      .filter((candidate) => candidate.distance <= maxDistance)
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 2);

    for (const candidate of nearest) {
      const key =
        node.id < candidate.id
          ? `${node.id}:${candidate.id}`
          : `${candidate.id}:${node.id}`;
      if (seen.has(key)) continue;

      seen.add(key);
      edges.push({ a: node.id, b: candidate.id });
      if (edges.length >= limit) return edges;
    }
  }

  return edges;
}

function createParticles(count: number, mobile: boolean): Particle[] {
  const random = createRandom(SCENE_SEED ^ 0x85ebca6b);
  const minRadius = mobile ? 50 : 92;
  const maxRadius = mobile ? 62 : 118;

  return Array.from({ length: count }, () => ({
    radius: Number(between(random, minRadius, maxRadius).toFixed(2)),
    angle: Number(between(random, 0, 360).toFixed(2)),
    duration: Number(
      between(random, mobile ? 18 : 26, mobile ? 30 : 44).toFixed(2)
    ),
    delay: Number(between(random, 0, 18).toFixed(2)),
    size: Number(between(random, 1.6, mobile ? 2.4 : 3).toFixed(2)),
    direction: random() > 0.5 ? "reverse" : "normal",
  }));
}

export function ParallaxBackground() {
  const [mobile, setMobile] = useState(false);
  const nodesSvgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const sync = () => setMobile(query.matches);

    sync();
    query.addEventListener("change", sync);

    return () => query.removeEventListener("change", sync);
  }, []);

  const stars = useMemo(
    () => createStars(mobile ? MOBILE_STARS : DESKTOP_STARS),
    [mobile]
  );
  const nodes = useMemo(
    () => createNodes(mobile ? MOBILE_NODES : DESKTOP_NODES),
    [mobile]
  );
  const edges = useMemo(() => createEdges(nodes, mobile), [nodes, mobile]);
  const particles = useMemo(
    () => createParticles(mobile ? MOBILE_PARTICLES : DESKTOP_PARTICLES, mobile),
    [mobile]
  );
  const hole = mobile ? HOLE_MOBILE : HOLE_DESKTOP;

  useEffect(() => {
    const svg = nodesSvgRef.current;
    if (!svg) return;

    const circles = Array.from(svg.querySelectorAll<SVGCircleElement>(".bg-node"));
    const layers = Array.from(document.querySelectorAll<HTMLElement>(".bg-layer"));
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let clientX = Number.NaN;
    let clientY = Number.NaN;

    const render = () => {
      frame = 0;

      if (motionQuery.matches) {
        for (const layer of layers) {
          layer.style.transform = "translate3d(0, 0, 0)";
        }
      } else {
        for (const layer of layers) {
          const speed = Number(layer.dataset.speed) || 0;
          const offset = -Math.min(window.scrollY * speed, 72);
          layer.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
        }
      }

      const rect = svg.getBoundingClientRect();
      const scale = Math.max(
        rect.width / VIEWBOX_WIDTH,
        rect.height / VIEWBOX_HEIGHT
      );
      const offsetX = (rect.width - VIEWBOX_WIDTH * scale) / 2;
      const offsetY = (rect.height - VIEWBOX_HEIGHT * scale) / 2;
      const pointerX = (clientX - rect.left - offsetX) / scale;
      const pointerY = (clientY - rect.top - offsetY) / scale;
      const radius = mobile ? 150 : 190;

      let closestIndex = -1;
      let closestDistance = Number.POSITIVE_INFINITY;
      const strengths: number[] = [];

      circles.forEach((circle, index) => {
        const node = nodes[index];
        const distance = Number.isFinite(clientX)
          ? Math.hypot(pointerX - node.x, pointerY - node.y)
          : Number.POSITIVE_INFINITY;
        const strength =
          distance < radius ? Math.pow(1 - distance / radius, 2) : 0;

        circle.style.setProperty("--node-lit", strength.toFixed(3));
        strengths.push(strength);

        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      circles.forEach((circle, index) => {
        circle.classList.toggle(
          "is-lit",
          strengths[index] > 0.18 && index === closestIndex
        );
      });
    };

    const schedule = () => {
      if (frame === 0) frame = requestAnimationFrame(render);
    };

    const onPointerMove = (event: PointerEvent) => {
      clientX = event.clientX;
      clientY = event.clientY;
      schedule();
    };

    const clear = () => {
      clientX = Number.NaN;
      clientY = Number.NaN;
      schedule();
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("blur", clear);
    motionQuery.addEventListener("change", schedule);
    schedule();

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("blur", clear);
      motionQuery.removeEventListener("change", schedule);
      if (frame !== 0) cancelAnimationFrame(frame);
    };
  }, [mobile, nodes]);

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
              cx={star.x}
              cy={star.y}
              r={star.radius}
              style={
                {
                  "--star-opacity": star.opacity,
                  "--twinkle-duration": `${star.duration}s`,
                  "--twinkle-delay": `-${star.delay}s`,
                } as CSSProperties
              }
            />
          ))}
        </svg>
      </div>

      <div className="bg-layer bg-layer--nodes" data-layer="nodes" data-speed="0.08">
        <svg
          ref={nodesSvgRef}
          className="bg-sky"
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          focusable="false"
        >
          <g>
            {edges.map((edge, index) => (
              <line
                key={index}
                className="bg-line"
                x1={nodes[edge.a].x}
                y1={nodes[edge.a].y}
                x2={nodes[edge.b].x}
                y2={nodes[edge.b].y}
              />
            ))}
          </g>
          <g>
            {nodes.map((node) => (
              <circle
                key={node.id}
                className="bg-node"
                cx={node.x}
                cy={node.y}
                r={node.radius}
                style={{ "--node-opacity": node.opacity } as CSSProperties}
              />
            ))}
          </g>
        </svg>
      </div>

      <ConstellationField />

      <div className="bg-layer bg-layer--hole" data-layer="hole" data-speed="0.13">
        <svg
          className="bg-sky"
          viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          focusable="false"
        >
          <g className="bg-hole-system" transform={`translate(${hole.x} ${hole.y})`}>
            <circle className="bg-hole-core" r={mobile ? 24 : 46} />
            <circle className="bg-hole-ring" r={mobile ? 36 : 70} pathLength={100} />
            {particles.map((particle, index) => (
              <g
                key={index}
                className="bg-orbit"
                style={
                  {
                    "--orbit-angle": `${particle.angle}deg`,
                    "--orbit-duration": `${particle.duration}s`,
                    "--orbit-delay": `-${particle.delay}s`,
                    "--orbit-direction": particle.direction,
                  } as CSSProperties
                }
              >
                <circle
                  className="bg-particle"
                  cx={particle.radius}
                  cy={0}
                  r={particle.size}
                />
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
