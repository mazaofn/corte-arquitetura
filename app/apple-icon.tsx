import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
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
          background: "#1d1b18",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            height: 3,
            background: "#ebe6db",
          }}
        />
        <div
          style={{
            fontFamily: "Arial, sans-serif",
            fontWeight: 800,
            fontSize: 92,
            lineHeight: 1,
            color: "#ebe6db",
            marginTop: 12,
          }}
        >
          C
        </div>
        <div
          style={{
            width: 72,
            height: 10,
            background: "#a34e28",
            marginTop: 10,
          }}
        />
        <div
          style={{
            display: "flex",
            width: "100%",
            height: 3,
            background: "#ebe6db",
            marginTop: 14,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
