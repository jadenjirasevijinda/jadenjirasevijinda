import Image from "next/image";
import { fullName, identity } from "@/content/identity";

export function SignatureFooter() {
  const { signature } = identity;

  return (
    <footer className="signature-footer">
      {signature && (
        <Image
          className="signature"
          src={signature.src}
          alt={`${fullName}’s handwritten signature`}
          width={signature.width}
          height={signature.height}
          sizes="112px"
        />
      )}
      <small>© {new Date().getFullYear()} {fullName}</small>
    </footer>
  );
}
