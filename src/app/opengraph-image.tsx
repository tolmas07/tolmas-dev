import { ImageResponse } from "next/og";

export const alt = "Tolmas.dev — AI & Vibe Coding Website Development in Tashkent & CIS";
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#05070d",
          backgroundImage:
            "radial-gradient(circle at 80% 20%, rgba(56,189,248,0.28), transparent 45%), radial-gradient(circle at 20% 80%, rgba(99,102,241,0.25), transparent 45%)",
          padding: "64px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "16px",
              background: "linear-gradient(135deg, #38bdf8, #2563eb, #4f46e5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            TM
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: "28px", fontWeight: 800 }}>Tolmas.dev</span>
            <span style={{ fontSize: "16px", color: "#38bdf8" }}>
              AI & Vibe Coding • Tashkent & CIS
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "58px", fontWeight: 800, lineHeight: 1.1 }}>
            Сайты под ключ в 3× быстрее агентств
          </div>
          <div style={{ fontSize: "26px", color: "#cbd5e1", lineHeight: 1.4 }}>
            Толмасбек Муртазоев • Next.js, React, SEO ТОП-1 • от $290 за 3–10 дней
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span>RU / UZ / EN • PageSpeed 98–100</span>
          <span style={{ color: "#38bdf8", fontWeight: 700 }}>@tolmas_prvt</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
