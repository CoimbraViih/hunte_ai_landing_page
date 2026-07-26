import { ImageResponse } from "next/og";

// Static Open Graph / Twitter share image for the whole site. This file
// convention auto-wires into both `openGraph.images` and `twitter.images`
// metadata (see app/layout.tsx) with no manual metadata changes needed.
//
// Built with plain flex/div primitives (no <svg>/<img>) to keep rendering
// fully within next/og's supported subset — the crosshair mark is
// reconstructed from a bordered circle + four positioned "tick" bars +
// a center dot, matching public/symbol.svg's shape and colors exactly.

export const alt = "Hunter.AI — Atendimento com IA Humanizada e Sites que Convertem";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

const SIGNAL = "#2EE6A0";
const AMBER = "#FFB23E";
const INK = "#0A0F0D";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 48,
          background: INK,
          backgroundImage:
            "radial-gradient(ellipse 70% 60% at 50% 40%, rgba(46,230,160,0.16), transparent 70%)",
        }}
      >
        {/* Crosshair mark, reconstructed from public/symbol.svg */}
        <div
          style={{
            position: "relative",
            display: "flex",
            width: 160,
            height: 160,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 116,
              height: 116,
              borderRadius: "50%",
              border: `6px solid ${SIGNAL}`,
              display: "flex",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 77,
              width: 6,
              height: 22,
              background: SIGNAL,
              display: "flex",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 77,
              width: 6,
              height: 22,
              background: SIGNAL,
              display: "flex",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 77,
              width: 22,
              height: 6,
              background: SIGNAL,
              display: "flex",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 77,
              width: 22,
              height: 6,
              background: SIGNAL,
              display: "flex",
            }}
          />
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: SIGNAL,
              display: "flex",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 88,
            fontWeight: 700,
            letterSpacing: -2,
          }}
        >
          <span style={{ color: "#E8EFEA" }}>Hunter</span>
          <span style={{ color: SIGNAL }}>.AI</span>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 32,
            fontWeight: 500,
            color: AMBER,
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        >
          Sempre alerta. Sempre no alvo.
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
