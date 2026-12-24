import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { fullName, identity } from "@/content/identity";
import { palette } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const portrait = await readFile(path.join(process.cwd(), "public", identity.photo.src));

  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: palette.onyx }}>
      <div style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: palette.forest,
        color: palette.white,
        borderBottom: `1px solid ${palette.gold}`,
        flexGrow: 1,
      }}>
        <div style={{ display: "flex", padding: 7, border: `1px solid ${palette.gold}`, borderRadius: 100 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/jpeg;base64,${portrait.toString("base64")}`}
            alt=""
            width={162}
            height={162}
            style={{ borderRadius: 90 }}
          />
        </div>
        <div style={{ display: "flex", fontSize: 65, fontWeight: 700, letterSpacing: -3, marginTop: 26 }}>
          {fullName}
        </div>
        <div style={{ display: "flex", width: 55, height: 3, background: palette.gold, marginTop: 14 }} />
      </div>
      <div style={{ display: "flex", height: 120 }} />
    </div>,
    { width: 1200, height: 630 },
  );
}
