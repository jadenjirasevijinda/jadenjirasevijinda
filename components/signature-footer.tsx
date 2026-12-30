import { cardCopy, type CardLanguage } from "@/content/card-language";
import { fullName } from "@/content/identity";

export function SignatureFooter({ language }: { language: CardLanguage }) {
  return (
    <footer className="signature-footer">
      <span className="signature" role="img" aria-label={cardCopy[language].signatureAlt} />
      <small>© 2026 {fullName}</small>
    </footer>
  );
}
