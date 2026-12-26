import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#f4768d" }}>
        <svg width="180" height="180" viewBox="0 0 64 64">
          <path fill="#10201c" d="M10 12h44v16H29v8h25v16H10z" />
        </svg>
      </div>
    ),
    size,
  );
}
