import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { cardCopy } from "@/content/card-language";
import { fullName, identity } from "@/content/identity";
import { palette } from "@/lib/site";

export const previewSize = { width: 1200, height: 630 };

export async function renderSocialPreview() {
  const portrait = await readFile(path.join(process.cwd(), "public", identity.photo.src));
  const schoolDivider = cardCopy.en.role.lastIndexOf(" · ");
  const roles = cardCopy.en.role.slice(0, schoolDivider);
  const school = cardCopy.en.role.slice(schoolDivider + 3);

  return new ImageResponse(
    <div style={{
      display: "flex",
      width: "100%",
      height: "100%",
      padding: 28,
      background: palette.onyx,
    }}>
      <div style={{
        display: "flex",
        alignItems: "center",
        width: "100%",
        gap: 52,
        padding: "0 58px",
        border: "1px solid #6f7655",
        borderRadius: 30,
        backgroundImage: "linear-gradient(115deg, #244a37, #15382a 65%, #102a20)",
        color: palette.white,
      }}>
        <div style={{
          display: "flex",
          padding: 8,
          border: `2px solid ${palette.gold}`,
          borderRadius: "50%",
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`data:image/jpeg;base64,${portrait.toString("base64")}`}
            alt=""
            width={248}
            height={248}
            style={{ borderRadius: "50%" }}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 58, height: 3, background: palette.gold, marginBottom: 25 }} />
          <div style={{ display: "flex", fontSize: 60, fontWeight: 700, letterSpacing: -3, lineHeight: 1.1 }}>
            {fullName}
          </div>
          <div style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 21,
            color: palette.gold,
            fontSize: 27,
            lineHeight: 1.35,
          }}>
            <span>{roles} ·</span>
            <span>{school}</span>
          </div>
        </div>
      </div>
    </div>,
    previewSize,
  );
}
