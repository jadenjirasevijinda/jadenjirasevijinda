import { fullName, identity } from "@/content/identity";
import { AnimatedSignature } from "./animated-signature";

export function SignatureFooter() {
  const { signature } = identity;

  return (
    <footer className="signature-footer">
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
