import { ImageResponse } from "next/og";
import { SITE } from "./lib/site";

export const alt = `${SITE.name} — ${SITE.author.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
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
          background:
            "radial-gradient(1100px 600px at 0% 0%, #052e2b 0%, #09090b 55%, #09090b 100%)",
          color: "#e4e4e7",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "1px solid #27272a",
              background: "#0f0f12",
              color: "#34d399",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 600,
              letterSpacing: -1,
            }}
          >
            ys
          </div>
          <div
            style={{
              color: "#a1a1aa",
              fontSize: 26,
              fontWeight: 500,
              letterSpacing: -0.2,
              display: "flex",
            }}
          >
            yusnarsetiyadi.dev
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#34d399",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
              fontSize: 22,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                background: "#34d399",
              }}
            />
            {SITE.author.headline}
          </div>

          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2.5,
              color: "#fafafa",
              display: "flex",
            }}
          >
            {SITE.name}
          </div>

          <div
            style={{
              fontSize: 32,
              color: "#a1a1aa",
              maxWidth: 980,
              lineHeight: 1.3,
              display: "flex",
            }}
          >
            Building robust APIs in Golang and JavaScript. Founder of ILY Code —
            digital solutions for students, creators, and businesses.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "#71717a",
            fontSize: 22,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            {["Go", "PHP", "PostgreSQL", "MongoDB", "AWS", "GCP"].map((t) => (
              <div
                key={t}
                style={{
                  padding: "8px 16px",
                  border: "1px solid #27272a",
                  borderRadius: 999,
                  fontFamily: "ui-monospace, monospace",
                  fontSize: 20,
                  color: "#d4d4d8",
                  display: "flex",
                }}
              >
                {t}
              </div>
            ))}
          </div>
          <div style={{ color: "#34d399", display: "flex" }}>
            Tangerang · ID
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
