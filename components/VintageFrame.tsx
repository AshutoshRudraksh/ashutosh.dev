import React from "react";

export function VintageFrame({ children }: { children: React.ReactNode }) {
  return (
    <div style={styles.outer}>
      <div style={styles.frame}>
        <div style={styles.inner}>
          {/* corner ornaments */}
          <span style={{...styles.corner, ...styles.tl}} />
          <span style={{...styles.corner, ...styles.tr}} />
          <span style={{...styles.corner, ...styles.bl}} />
          <span style={{...styles.corner, ...styles.br}} />

          {/* top flourish */}
          <div style={styles.flourishTop} />
          {children}
          {/* bottom flourish */}
          <div style={styles.flourishBottom} />
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  outer: {
    minHeight: "100vh",
    padding: "28px 14px",
    display: "flex",
    justifyContent: "center",
  },
  frame: {
    width: "min(980px, 100%)",
    borderRadius: 18,
    padding: 14,
    backgroundImage:
      "linear-gradient(180deg, rgba(255,255,255,.22), rgba(0,0,0,.06)), url('/textures/parchment.png')",
    backgroundSize: "auto, cover",
    backgroundBlendMode: "normal, multiply",
    boxShadow: "0 18px 50px rgba(0,0,0,.25)",
    border: "1px solid rgba(42,31,22,.25)",
  },
  inner: {
    position: "relative",
    borderRadius: 14,
    padding: "22px 18px 18px",
    backgroundImage:
      "radial-gradient(900px 500px at 50% 0%, rgba(255,255,255,.35), transparent 55%)," +
      "linear-gradient(180deg, rgba(231,215,184,.9), rgba(217,195,154,.9))," +
      "url('/textures/ink-noise.png')," +
      "url('/textures/parchment.png')",
    backgroundSize: "auto, auto, 360px 360px, cover",
    backgroundBlendMode: "normal, normal, multiply, normal",
    border: "1px solid rgba(42,31,22,.28)",
    overflow: "hidden",
  },
  corner: {
    position: "absolute",
    width: 46,
    height: 46,
    border: "2px solid rgba(42,31,22,.35)",
    borderRadius: 10,
    opacity: 0.55,
    transform: "rotate(45deg)",
    background: "rgba(255,255,255,.10)",
  },
  tl: { top: -10, left: -10 },
  tr: { top: -10, right: -10 },
  bl: { bottom: -10, left: -10 },
  br: { bottom: -10, right: -10 },

  flourishTop: {
    height: 18,
    marginBottom: 14,
    background:
      "linear-gradient(90deg, transparent, rgba(42,31,22,.35), transparent)",
    maskImage:
      "radial-gradient(14px 8px at 50% 50%, black 60%, transparent 62%)",
    opacity: 0.7,
  },
  flourishBottom: {
    height: 18,
    marginTop: 14,
    background:
      "linear-gradient(90deg, transparent, rgba(42,31,22,.35), transparent)",
    maskImage:
      "radial-gradient(14px 8px at 50% 50%, black 60%, transparent 62%)",
    opacity: 0.7,
  },
};
