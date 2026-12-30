import { renderSocialPreview } from "@/lib/social-preview";

export const dynamic = "force-static";

export async function GET() {
  return renderSocialPreview();
}
