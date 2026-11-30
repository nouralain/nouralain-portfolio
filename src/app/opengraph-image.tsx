import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Palette values are duplicated here because ImageResponse can't read CSS variables.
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
          padding: 80,
          background: "#F7F3EC",
          color: "#1C1A17",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 700, display: "flex" }}>
          NA<span style={{ color: "#7B1E32" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ fontSize: 44, color: "#7B1E32", marginTop: 12 }}>{site.role}</div>
        </div>
        <div style={{ fontSize: 28, color: "#6B6358", display: "flex" }}>
          {site.location} · Next.js · TypeScript · Node.js · PostgreSQL
        </div>
      </div>
    ),
    size,
  );
}
