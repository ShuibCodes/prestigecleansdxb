import { ImageResponse } from "next/og";

export const alt = "Prestige Cleans DXB, your virtual butler in Dubai";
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
          background: "#0B1C52",
          color: "#FFFFFF",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, fontWeight: 700 }}>
          Prestige Cleans DXB
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 24,
            maxWidth: 900,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -2,
            }}
          >
            Your space now comes with a butler.
          </div>
          <div style={{ display: "flex", fontSize: 28, lineHeight: 1.4 }}>
            Send a photo. We clean it, send the after, and leave once you are happy.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            fontWeight: 700,
            color: "#FFFFFF",
          }}
        >
          <div
            style={{
              display: "flex",
              background: "#FFD24A",
              borderRadius: 10,
              padding: "8px 16px",
            }}
          >
            10% off
          </div>
          first time customers
        </div>
      </div>
    ),
    size,
  );
}
