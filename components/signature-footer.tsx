import type { ReactNode } from "react";
import { cardCopy, type CardLanguage } from "@/content/card-language";
import { fullName } from "@/content/identity";

export function SignatureFooter({ language, languagePicker }: { language: CardLanguage; languagePicker: ReactNode }) {
  return (
    <footer className="signature-footer">
      <span className="signature" role="img" aria-label={cardCopy[language].signatureAlt} />
      <div className="footer-meta">
        <small>© 2026 {fullName}</small>
        <div className="footer-language">{languagePicker}</div>
      </div>
    </footer>
  );
}
