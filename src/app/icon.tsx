import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Palette values are duplicated here because ImageResponse can't read CSS variables.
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
          background: "#7B1E32",
          color: "#FFFFFF",
          borderRadius: 14,
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        NA
      </div>
    ),
    size,
  );
}
