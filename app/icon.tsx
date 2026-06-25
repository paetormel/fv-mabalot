import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#a16207",
          color: "#fef9ee",
          fontSize: "16px",
          fontWeight: 700,
          borderRadius: "8px",
        }}
      >
        FV
      </div>
    ),
    { ...size },
  );
}
