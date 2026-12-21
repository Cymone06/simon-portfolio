import { ImageResponse } from "next/og";
import { PROFILE } from "@/data/portfolio";

export const alt = `${PROFILE.name} — ${PROFILE.title}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          backgroundColor: "#09090b",
          color: "#fafafa",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "24px",
              color: "#a1a1aa",
            }}
          >
            <span>@{PROFILE.handle}</span>
            <span>•</span>
            <span>{PROFILE.location}</span>
          </div>
          <div
            style={{
              border: "1px solid #27272a",
              borderRadius: "999px",
              padding: "8px 20px",
              fontSize: "20px",
              color: "#34d399",
            }}
          >
            {PROFILE.availability}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: "68px",
              fontWeight: 800,
              letterSpacing: "-2px",
              lineHeight: 1.05,
            }}
          >
            {PROFILE.name}
          </div>
          <div style={{ fontSize: "34px", color: "#a1a1aa" }}>
            {PROFILE.title}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "14px",
            fontSize: "20px",
            color: "#d4d4d8",
          }}
        >
          <span>Next.js</span>
          <span>·</span>
          <span>TypeScript</span>
          <span>·</span>
          <span>Node.js</span>
          <span>·</span>
          <span>Tailwind CSS</span>
          <span>·</span>
          <span>Aura Digital Hub</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
