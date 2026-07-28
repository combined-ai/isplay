import { ImageResponse } from "next/og";

export const alt = "isplay Docs — Replay and analyze agent runs";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "stretch",
        background:
          "radial-gradient(circle at 80% 20%, rgba(9, 67, 160, 0.65), transparent 35%), #010101",
        color: "white",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Arial, sans-serif",
        height: "100%",
        justifyContent: "space-between",
        padding: "72px 80px",
        width: "100%",
      }}
    >
      <div style={{ alignItems: "center", display: "flex" }}>
        <span style={{ fontSize: 42, fontWeight: 700, letterSpacing: "-2px" }}>isplay</span>
        <span
          style={{
            border: "1px solid rgba(255, 255, 255, 0.35)",
            borderRadius: 999,
            color: "rgba(255, 255, 255, 0.78)",
            display: "flex",
            fontSize: 18,
            letterSpacing: "3px",
            marginLeft: 22,
            padding: "9px 15px 7px",
          }}
        >
          DOCS
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", maxWidth: 920 }}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: "-3px",
            lineHeight: 1.05,
          }}
        >
          Replay and analyze agent runs.
        </div>
        <div
          style={{
            color: "rgba(255, 255, 255, 0.66)",
            display: "flex",
            fontSize: 28,
            lineHeight: 1.35,
            marginTop: 26,
          }}
        >
          Guides, concepts, SDK references, and infrastructure documentation.
        </div>
      </div>

      <div
        style={{
          alignItems: "center",
          color: "rgba(255, 255, 255, 0.5)",
          display: "flex",
          fontFamily: "monospace",
          fontSize: 20,
          justifyContent: "space-between",
        }}
      >
        <span>isplay.dev/docs</span>
        <span style={{ color: "#9ebdff" }}>DOCUMENTATION</span>
      </div>
    </div>,
    size,
  );
}
