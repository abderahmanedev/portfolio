import { ImageResponse } from "next/og";

export const alt =
  "Abderrahmane Djouama — Automatic Control & Industrial Computing | Digital CV";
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
          backgroundColor: "#F4F3EE",
          color: "#141413",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px",
          border: "1px solid #DCD9D0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #DCD9D0",
            paddingBottom: "24px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "14px",
                height: "14px",
                backgroundColor: "#D62828",
              }}
            />
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              ABDERRAHMANE DJOUAMA // DIGITAL CV
            </span>
          </div>
          <span style={{ fontSize: "20px", color: "#66645D" }}>
            BISKRA, ALGERIA
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "960px",
          }}
        >
          <span
            style={{
              fontSize: "20px",
              color: "#D62828",
              fontWeight: 600,
              letterSpacing: "0.08em",
            }}
          >
            AUTOMATIC CONTROL & INDUSTRIAL COMPUTING · SOFTWARE ENGINEERING · TECH CREATOR
          </span>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.12,
              color: "#141413",
            }}
          >
            Abderrahmane Djouama
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              color: "#66645D",
            }}
          >
            Desktop Apps, Web Tools, Game Modding, PC Hardware Diagnostics & ~25K Student Tech Community.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #DCD9D0",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#66645D",
          }}
        >
          <span>@eng_abderrahmane · github.com/abderahmanedev</span>
          <span style={{ color: "#141413", fontWeight: 600 }}>
            by abderrahmane dev
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
