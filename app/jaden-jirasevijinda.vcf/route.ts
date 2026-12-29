import { readFile } from "node:fs/promises";
import path from "node:path";
import { contactCardPath, fullName, identity } from "@/content/identity";
import { homepageUrl } from "@/lib/site";

export const dynamic = "force-static";

function escapeText(value: string) {
  return value.replaceAll("\\", "\\\\").replace(/\r\n|\r|\n/g, "\\n")
    .replaceAll(";", "\\;").replaceAll(",", "\\,");
}

function labeledField(group: string, field: string, label: string) {
  return [`${group}.${field}`, `${group}.X-ABLabel:${label}`];
}

function foldLine(line: string) {
  let folded = "";
  let width = 0;

  for (const character of line) {
    const bytes = Buffer.byteLength(character);
    if (width + bytes > 75) {
      folded += "\r\n ";
      width = 1;
    }
    folded += character;
    width += bytes;
  }

  return folded;
}

export async function GET() {
  const { city, region, country, phoneNumber, lineUrl, includePhoto, photoSrc } = identity.vCard;
  const fields = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeText(identity.familyName)};${escapeText(identity.givenName)};;;`,
    `FN:${escapeText(fullName)}`,
    `TITLE:${escapeText("GEA President")}`,
    `ORG:${escapeText("Livermore High School")}`,
    `NOTE:${escapeText(`GEA President · Pillars of Tech Vice President · WeChat: ${identity.weChatId}`)}`,
    ...labeledField("item1", `EMAIL;TYPE=INTERNET:${escapeText(identity.email)}`, "Email"),
    ...labeledField("item2", `ADR:;;;${escapeText(city)};${escapeText(region)};;${escapeText(country)}`, "Location"),
  ];

  if (phoneNumber) fields.push(`TEL;TYPE=CELL,VOICE:${escapeText(phoneNumber)}`);
  if (homepageUrl) fields.push(...labeledField("item4", `URL:${homepageUrl.href}`, "Website"));
  fields.push(...labeledField("item5", `URL:${identity.linkedInUrl}`, "LinkedIn"));
  if (lineUrl) fields.push(...labeledField("item6", `URL:${lineUrl}`, "LINE"));

  if (includePhoto) {
    const photo = await readFile(path.join(process.cwd(), "public", photoSrc ?? identity.photo.src));
    fields.push(`PHOTO;ENCODING=b;TYPE=JPEG:${photo.toString("base64")}`);
  }

  fields.push("END:VCARD", "");

  return new Response(fields.map(foldLine).join("\r\n"), {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${path.basename(contactCardPath)}"`,
    },
  });
}
