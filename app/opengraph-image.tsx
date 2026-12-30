import { fullName } from "@/content/identity";
import { previewSize, renderSocialPreview } from "@/lib/social-preview";

export const alt = fullName;
export const size = previewSize;
export const contentType = "image/png";
export const dynamic = "force-static";

export default renderSocialPreview;
