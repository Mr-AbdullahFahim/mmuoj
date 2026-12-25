import { ImageResponse } from "next/og";

export const alt = "majlisGo: Suhur and Iftar delivery";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0e1b3d", color: "white" }}>
        <div style={{ fontSize: 120, color: "#f2b544" }}>majlisGo</div>
        <div style={{ fontSize: 52 }}>Suhur and Iftar, delivered to you</div>
        <div style={{ fontSize: 32, marginTop: 24, opacity: 0.8 }}>Muslim Majlis, University of Jaffna</div>
      </div>
    ),
    size,
  );
}
