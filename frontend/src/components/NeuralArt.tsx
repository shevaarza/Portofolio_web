const LAYERS = [3, 5, 5, 2];
const W = 480;
const H = 400;
const X = [60, 180, 300, 420];

const y = (layer: number, i: number) => {
  const n = LAYERS[layer] ?? 1;
  const gap = 64;
  return H / 2 + (i - (n - 1) / 2) * gap;
};

/** Decorative feed-forward network. Purely illustrative; it shows no data. */
export default function NeuralArt() {
  const lines: { x1: number; y1: number; x2: number; y2: number; layer: number; key: string }[] = [];
  for (let l = 0; l < LAYERS.length - 1; l++) {
    for (let a = 0; a < (LAYERS[l] ?? 0); a++) {
      for (let b = 0; b < (LAYERS[l + 1] ?? 0); b++) {
        lines.push({ x1: X[l] ?? 0, y1: y(l, a), x2: X[l + 1] ?? 0, y2: y(l + 1, b), layer: l, key: `${l}-${a}-${b}` });
      }
    }
  }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full max-w-md" aria-hidden="true" focusable="false">
      <g stroke="#4C8DFF" strokeOpacity="0.4" strokeWidth="1">
        {lines.map((ln) => (
          <line
            key={ln.key}
            x1={ln.x1} y1={ln.y1} x2={ln.x2} y2={ln.y2}
            pathLength={1}
            className="net-line"
            style={{ animationDelay: `${ln.layer * 0.35}s` }}
          />
        ))}
      </g>
      {LAYERS.map((count, l) =>
        Array.from({ length: count }, (_, i) => {
          const output = l === LAYERS.length - 1;
          return (
            <circle
              key={`${l}-${i}`}
              cx={X[l]} cy={y(l, i)} r={output ? 11 : 8}
              fill="#0A1224"
              stroke={output ? "#33D6EE" : "#4C8DFF"}
              strokeWidth="2"
              className="net-node"
              style={{ animationDelay: `${l * 0.35}s` }}
            />
          );
        }),
      )}
    </svg>
  );
}
