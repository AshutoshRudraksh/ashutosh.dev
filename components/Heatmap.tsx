function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function Heatmap({ seed = 1452 }: { seed?: number }) {
  const rnd = mulberry32(seed);
  const weeks = 16;
  const days = 7;

  const cells = Array.from({ length: weeks * days }, () => {
    const v = rnd();
    // 0..4 intensity with green tones
    const level = v < 0.4 ? 0 : v < 0.6 ? 1 : v < 0.75 ? 2 : v < 0.88 ? 3 : 4;
    return level;
  });

  const colors = [
    "rgba(43,30,20,.15)",   // empty
    "rgba(74,87,59,.45)",   // light green
    "rgba(74,87,59,.6)",    // medium
    "rgba(74,87,59,.75)",   // dark
    "rgba(74,87,59,.9)",    // darkest
  ];

  return (
    <div style={wrap}>
      <div style={grid}>
        {cells.map((lvl, i) => (
          <div
            key={i}
            style={{
              ...cell,
              background: colors[lvl],
            }}
          />
        ))}
      </div>
      <div style={legend} className="muted">
        <span>Apr 1</span>
        <span>◊●●●●●●●●●●●●●●●●</span>
      </div>
    </div>
  );
}

const wrap: React.CSSProperties = {
  borderRadius: 12,
  padding: 14,
  border: "1px solid rgba(42,31,22,.18)",
  background: "rgba(255,255,255,.12)",
};

const grid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(16, 12px)",
  gridTemplateRows: "repeat(7, 12px)",
  gap: 4,
  justifyContent: "start",
};

const cell: React.CSSProperties = {
  width: 12,
  height: 12,
  borderRadius: 2,
  border: "1px solid rgba(43,30,20,.12)",
};

const legend: React.CSSProperties = {
  marginTop: 10,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  fontSize: 12,
};
