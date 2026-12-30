import Image from "next/image";
import { fullName, identity } from "@/content/identity";

export function SignatureFooter() {
  const { signature } = identity;

  return (
    <footer className="signature-footer">
      {signature && (
        <Image
          {...signature}
          className="signature"
          alt="Jaden Jirasevijinda signature"
          sizes="(min-width: 60rem) 112px, 82px"
        />
      )}
      <small>© 2026 {fullName}</small>
    </footer>
  );
}
