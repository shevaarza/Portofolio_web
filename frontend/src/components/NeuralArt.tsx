"use client";

import { useState } from "react";

const LAYERS = [3, 5, 5, 2];
const W = 480;
const H = 400;
const X = [60, 180, 300, 420];
const FILLS = ["#C6DBEF", "#9ECAE1", "#6BAED6", "#08519C"];
const LAYER_LABELS = ["Input", "Hidden 1", "Hidden 2", "Output"];

const y = (layer: number, i: number) => {
  const n = LAYERS[layer] ?? 1;
  return H / 2 + (i - (n - 1) / 2) * 64;
};

export default function NeuralArt() {
  const [hoveredNode, setHoveredNode] = useState<{ layer: number; index: number } | null>(null);

  const lines: {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    layer: number;
    fromIdx: number;
    toIdx: number;
    hasSignal: boolean;
    key: string;
  }[] = [];

  for (let l = 0; l < LAYERS.length - 1; l++) {
    for (let a = 0; a < (LAYERS[l] ?? 0); a++) {
      for (let b = 0; b < (LAYERS[l + 1] ?? 0); b++) {
        // Pilih jalur sinyal secara merata agar tidak terlalu ramai namun tetap hidup
        const hasSignal = (a + b) % 2 === 0;
        lines.push({
          x1: X[l] ?? 0,
          y1: y(l, a),
          x2: X[l + 1] ?? 0,
          y2: y(l + 1, b),
          layer: l,
          fromIdx: a,
          toIdx: b,
          hasSignal,
          key: `${l}-${a}-${b}`,
        });
      }
    }
  }

  return (
    <div className="relative w-full">
      {/* Glow lembut di tengah diagram */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-8 rounded-full bg-sky/25 blur-2xl"
      />

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="relative h-auto w-full select-none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="signalGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#0ea5e9" stopOpacity="1" />
            <stop offset="100%" stopColor="#08519C" stopOpacity="1" />
          </linearGradient>
        </defs>

        {/* Garis Koneksi Dasar */}
        <g>
          {lines.map((ln) => {
            const isHighlighted =
              hoveredNode !== null &&
              ((hoveredNode.layer === ln.layer && hoveredNode.index === ln.fromIdx) ||
                (hoveredNode.layer === ln.layer + 1 && hoveredNode.index === ln.toIdx));

            return (
              <line
                key={ln.key}
                x1={ln.x1}
                y1={ln.y1}
                x2={ln.x2}
                y2={ln.y2}
                pathLength={1}
                stroke={isHighlighted ? "#08519C" : "#6BAED6"}
                strokeOpacity={isHighlighted ? 0.9 : hoveredNode ? 0.2 : 0.55}
                strokeWidth={isHighlighted ? 2.2 : 1.2}
                className="net-line transition-all duration-300"
                style={{ animationDelay: `${ln.layer * 0.25}s` }}
              />
            );
          })}
        </g>

        {/* Pulsa Sinyal Data yang Mengalir dari Input ke Output */}
        <g pointerEvents="none">
          {lines
            .filter((ln) => ln.hasSignal)
            .map((ln) => (
              <line
                key={`sig-${ln.key}`}
                x1={ln.x1}
                y1={ln.y1}
                x2={ln.x2}
                y2={ln.y2}
                pathLength={1}
                stroke="url(#signalGrad)"
                strokeWidth="2.6"
                strokeLinecap="round"
                className="net-signal"
                style={{
                  animationDelay: `${ln.layer * 0.65 + (ln.fromIdx % 3) * 0.2}s`,
                }}
              />
            ))}
        </g>

        {/* Gelombang Ripple + Node Neuron */}
        {LAYERS.map((count, l) =>
          Array.from({ length: count }, (_, i) => {
            const cx = X[l] ?? 0;
            const cy = y(l, i);
            const r = l === LAYERS.length - 1 ? 13 : 10;
            const delay = `${l * 0.65 + (i % 2) * 0.15}s`;

            return (
              <g
                key={`${l}-${i}`}
                onMouseEnter={() => setHoveredNode({ layer: l, index: i })}
                onMouseLeave={() => setHoveredNode(null)}
                className="cursor-pointer"
              >
                {/* Lingkaran gelombang aktivasi */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="none"
                  stroke="#0ea5e9"
                  strokeWidth="1.5"
                  className="net-ripple"
                  style={{ animationDelay: delay }}
                />

                {/* Titik Neuron Utama */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill={FILLS[l]}
                  stroke="#0B2A4A"
                  strokeWidth="2"
                  className="net-node"
                  style={{ animationDelay: delay }}
                />
              </g>
            );
          })
        )}

        {/* Label Layer Halus di Bagian Bawah */}
        {X.map((xPos, idx) => (
          <text
            key={LAYER_LABELS[idx]}
            x={xPos}
            y={H - 12}
            textAnchor="middle"
            fill="#475569"
            fontSize="11"
            fontWeight="600"
            letterSpacing="0.04em"
          >
            {LAYER_LABELS[idx]}
          </text>
        ))}
      </svg>
    </div>
  );
}