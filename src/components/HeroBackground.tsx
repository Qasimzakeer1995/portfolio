"use client";

import { useReducedMotion } from "framer-motion";

/**
 * Animated "neural network" constellation — an on-theme tech/AI backdrop drawn
 * as a scalable SVG (no image asset needed). Nodes twinkle, the field drifts
 * gently, and data pulses travel along the links. All motion is opacity/SMIL
 * and is disabled for reduced-motion users.
 *
 * Coordinates are fixed (no randomness) so server and client render identically.
 */

// Nodes in a 1000 x 600 field.
const NODES: { x: number; y: number; r: number }[] = [
  { x: 90, y: 110, r: 3 },
  { x: 230, y: 60, r: 2.5 },
  { x: 370, y: 150, r: 3.5 },
  { x: 510, y: 80, r: 2.5 },
  { x: 640, y: 170, r: 3 },
  { x: 780, y: 90, r: 2.5 },
  { x: 910, y: 160, r: 3.5 },
  { x: 150, y: 280, r: 2.5 },
  { x: 300, y: 340, r: 3 },
  { x: 460, y: 270, r: 3.5 },
  { x: 600, y: 360, r: 2.5 },
  { x: 740, y: 300, r: 3 },
  { x: 880, y: 380, r: 2.5 },
  { x: 120, y: 470, r: 3 },
  { x: 280, y: 520, r: 2.5 },
  { x: 440, y: 460, r: 3 },
  { x: 590, y: 540, r: 3.5 },
  { x: 720, y: 480, r: 2.5 },
  { x: 860, y: 540, r: 3 },
];

// Links between node indices.
const LINKS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6],
  [0, 7], [2, 8], [3, 9], [4, 10], [5, 11], [6, 12],
  [7, 8], [8, 9], [9, 10], [10, 11], [11, 12],
  [7, 13], [8, 14], [9, 15], [10, 16], [11, 17], [12, 18],
  [13, 14], [14, 15], [15, 16], [16, 17], [17, 18],
  [2, 9], [4, 11], [8, 15], [10, 17],
];

// A few links carry a traveling "data pulse".
const PULSE_LINKS = [1, 7, 13, 19, 24, 28];

export default function HeroBackground() {
  const reduce = useReducedMotion();

  return (
    <svg
      className="absolute inset-0 h-full w-full text-accent"
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden
    >
      {/* Gentle drift of the whole field. */}
      <g className={reduce ? "" : "animate-float-medium"} style={{ transformOrigin: "center" }}>
        {/* Links */}
        <g stroke="currentColor" strokeWidth={1} opacity={0.25}>
          {LINKS.map(([a, b], i) => (
            <line key={i} x1={NODES[a].x} y1={NODES[a].y} x2={NODES[b].x} y2={NODES[b].y} />
          ))}
        </g>

        {/* Nodes (twinkling) */}
        <g fill="currentColor">
          {NODES.map((n, i) => (
            <circle
              key={i}
              cx={n.x}
              cy={n.y}
              r={n.r}
              className={reduce ? "" : "animate-pulse-soft"}
              style={{ animationDelay: `${(i % 6) * 0.7}s` }}
            />
          ))}
        </g>

        {/* Data pulses traveling along select links. */}
        {!reduce &&
          PULSE_LINKS.map((linkIndex, i) => {
            const [a, b] = LINKS[linkIndex];
            return (
              <circle key={`p-${i}`} r={2.5} fill="currentColor" opacity={0.9}>
                <animateMotion
                  dur={`${4 + i}s`}
                  repeatCount="indefinite"
                  path={`M${NODES[a].x},${NODES[a].y} L${NODES[b].x},${NODES[b].y}`}
                />
              </circle>
            );
          })}
      </g>
    </svg>
  );
}
