import { ImageResponse } from "next/og";

export const alt = "Zoto — Apps by Zoto";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#101010", color: "#fffffff5" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, fontWeight: 600 }}>
          <div style={{ width: 20, height: 20, borderRadius: 9999, background: "#c4e58a" }} />
          zoto
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: -1.5, lineHeight: 1.1 }}>A home for everything Zoto builds.</div>
          <div style={{ fontSize: 30, color: "#ffffff9e" }}>zoto.dev · Zoto Book — microfinance ERP</div>
        </div>
      </div>
    ),
    size,
  );
}
