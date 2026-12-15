import { ImageResponse } from "next/og";

export const alt = "諏訪子の鉄輪、どこまで飛ぶ？";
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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #e0f2fe 0%, #d1fae5 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 700, color: "#7c3aed", display: "flex" }}>東方Project 二次創作</div>
        <div
          style={{
            fontSize: 84,
            fontWeight: 800,
            color: "#1e293b",
            marginTop: 24,
            display: "flex",
          }}
        >
          諏訪子の鉄輪、どこまで飛ぶ？
        </div>
        <div
          style={{ fontSize: 36, color: "#475569", marginTop: 16, display: "flex" }}
        >
          引っ張りすぎると、鉄の輪は宇宙まで飛んでいく
        </div>
        <div
          style={{ fontSize: 30, color: "#4f46e5", marginTop: 32, display: "flex" }}
        >
          suwakero クソゲー置き場
        </div>
      </div>
    ),
    { ...size },
  );
}
