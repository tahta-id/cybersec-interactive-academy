import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const alt = "CyberSec Interactive Academy — kurikulum keamanan siber Indonesia";
export const size = { width: 1200, height: 630 };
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
          background: "#04080f",
          color: "#f8fafc",
          padding: "72px",
          fontFamily: "Arial, sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "0",
            backgroundImage:
              "radial-gradient(circle at 85% 15%, rgba(52,211,153,0.22), transparent 32%), radial-gradient(circle at 15% 90%, rgba(56,189,248,0.12), transparent 32%)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            fontSize: "26px",
            letterSpacing: "0.12em",
            color: "#6ee7b7",
            fontWeight: 700,
          }}
        >
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "14px",
              border: "2px solid #34d399",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "rgba(52,211,153,0.12)",
            }}
          >
            C
          </div>
          CYBERSEC INTERACTIVE ACADEMY
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "76px",
              lineHeight: 1.02,
              fontWeight: 800,
              letterSpacing: "-0.04em",
              maxWidth: "1010px",
            }}
          >
            <span>Keamanan siber.</span>
            <span style={{ color: "#6ee7b7" }}>Dari dasar sampai mahir.</span>
          </div>
          <div style={{ fontSize: "29px", color: "#a7b5c8", maxWidth: "950px" }}>
            Bahasa Indonesia · 12 modul · 3 level · lab interaktif · referensi resmi
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "22px",
            color: "#7f91a8",
            borderTop: "1px solid rgba(148,163,184,0.18)",
            paddingTop: "28px",
          }}
        >
          <span>Materi defensif · latihan hanya pada sistem berizin</span>
          <span style={{ color: "#6ee7b7" }}>tahta-id.github.io</span>
        </div>
      </div>
    ),
    size,
  );
}
