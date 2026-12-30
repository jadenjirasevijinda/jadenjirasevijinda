import QRCode from "qrcode";
import { canonicalCardUrl } from "@/lib/site";

export const dynamic = "force-static";

export async function GET() {
  const svg = await QRCode.toString(canonicalCardUrl.href, {
    type: "svg",
    width: 232,
    margin: 4,
    errorCorrectionLevel: "M",
  });

  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
}
