import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ebe6db",
          padding: 80,
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: "monospace",
            fontSize: 22,
            letterSpacing: 5,
            textTransform: "uppercase",
            color: "#6f695d",
          }}
        >
          <span>Escritório — Prancha 01</span>
          <span>Corte A–A’</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 150,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: -5,
              color: "#1d1b18",
            }}
          >
            CORTE
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 30,
              lineHeight: 1.4,
              color: "#4a453c",
              maxWidth: 780,
            }}
          >
            Casas pensadas para permanecer.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #1d1b18",
            paddingTop: 26,
          }}
        >
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#a34e28",
            }}
          >
            Espaço · Matéria · Proporção · Luz
          </span>
          <span
            style={{
              fontFamily: "monospace",
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#6f695d",
            }}
          >
            Zentrix Interactive
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
