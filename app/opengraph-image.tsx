import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Zoto — Apps by Zoto";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const data = await readFile(join(process.cwd(), "public/zoto.jpeg"));
  const logo = `data:image/jpeg;base64,${data.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#0f0f0f", color: "#ffffff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, fontWeight: 600 }}>
          <img src={logo} width={56} height={56} alt="" style={{ borderRadius: 8 }} />
          zoto
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 72, fontWeight: 600, letterSpacing: -3, lineHeight: 1.1 }}>A home for all Zoto Products</div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30, color: "#999999" }}>
            <div style={{ width: 12, height: 12, borderRadius: 9999, background: "#da7858" }} />
            zoto.dev
          </div>
        </div>
      </div>
    ),
    size,
  );
}
