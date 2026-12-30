import { cardCopy, type CardLanguage } from "@/content/card-language";
import { fullName, identity } from "@/content/identity";

export function SignatureFooter({ language }: { language: CardLanguage }) {
  return (
    <footer className="signature-footer">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/media/card-signature.webp"
        className="signature"
        alt={cardCopy[language].signatureAlt}
        width={336}
        height={155}
      />
      <div className="footer-details">
        <small className="footer-contact">
          <a href={`mailto:${identity.email}`}>{identity.email}</a>
          <span aria-hidden="true">·</span>
          <span>{cardCopy[language].location}</span>
        </small>
        <small>© 2026 {fullName}</small>
      </div>
    </footer>
  );
}
