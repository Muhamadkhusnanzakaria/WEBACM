import { ImageResponse } from "next/og";
import { company } from "@/data/company";

export function renderOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#111318",
          color: "#F5F5F0",
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 6,
            color: "#D7FF3F",
            textTransform: "uppercase",
          }}
        >
          Creative Digital Agency
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 108,
            fontWeight: 700,
            lineHeight: 1.02,
            letterSpacing: -3,
            maxWidth: 1000,
          }}
        >
          {company.tagline}
        </div>
        <div style={{ display: "flex", fontSize: 32 }}>{company.name}</div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}