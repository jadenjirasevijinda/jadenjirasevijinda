import QRCode from "qrcode";
import { publicCardUrl } from "@/content/identity";

export const dynamic = "force-static";

export async function GET() {
  const svg = await QRCode.toString(publicCardUrl, {
    type: "svg",
    width: 184,
    margin: 4,
    errorCorrectionLevel: "M",
  });

  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
}
