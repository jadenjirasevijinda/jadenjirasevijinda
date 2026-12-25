import type { CSSProperties } from "react";
import { fullName, identity } from "@/content/identity";
import { AnimatedSignature } from "./animated-signature";

export function SignatureFooter() {
  const { signature } = identity;
  const style = signature ? { "--signature-height-ratio": signature.height / signature.width } as CSSProperties : undefined;

  return (
    <footer className="signature-footer" style={style}>
      {signature && (
        <AnimatedSignature
          {...signature}
          alt={`${fullName}’s handwritten signature`}
        />
      )}
      <small>© {new Date().getFullYear()} {fullName}</small>
    </footer>
  );
}
