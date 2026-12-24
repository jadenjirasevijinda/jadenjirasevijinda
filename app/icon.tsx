import { ImageResponse } from "next/og";
import { palette } from "@/lib/site";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
      width: 64,
      height: 64,
      borderRadius: 32,
      background: palette.forest,
    }}>
      <div style={{ width: 16, height: 16, borderRadius: 8, background: palette.gold }} />
      <div style={{
        width: 32,
        height: 17,
        borderRadius: "16px 16px 4px 4px",
        background: palette.gold,
      }} />
    </div>,
    size,
  );
}
