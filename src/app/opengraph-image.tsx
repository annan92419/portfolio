import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

// The preview shown when a link to the site is shared (Slack, LinkedIn, email).
export const alt = `${profile.name}: ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0e1418",
          color: "#e8edf2",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, fontWeight: 700, color: "#ff7a59" }}>
          {profile.name}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 72, fontWeight: 700, lineHeight: 1.08, maxWidth: 960 }}>
            {profile.headline}
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#b7c2cc" }}>{profile.role}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#8fa0ae" }}>jesseannan.dev</div>
      </div>
    ),
    size,
  );
}
