const LAYERS = [3, 5, 5, 2];
const W = 480;
const H = 400;
const X = [60, 180, 300, 420];
// One palette color per layer: input to output gets steadily deeper.
const FILLS = ["#C6DBEF", "#9ECAE1", "#6BAED6", "#08519C"];

const y = (layer: number, i: number) => {
  const n = LAYERS[layer] ?? 1;
  return H / 2 + (i - (n - 1) / 2) * 64;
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
    <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" aria-hidden="true" focusable="false">
      <g stroke="#6BAED6" strokeOpacity="0.7" strokeWidth="1.25">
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
        Array.from({ length: count }, (_, i) => (
          <circle
            key={`${l}-${i}`}
            cx={X[l]} cy={y(l, i)} r={l === LAYERS.length - 1 ? 13 : 10}
            fill={FILLS[l]}
            stroke="#0B2A4A"
            strokeWidth="2"
            className="net-node"
            style={{ animationDelay: `${l * 0.35}s` }}
          />
        )),
      )}
    </svg>
  );
}
