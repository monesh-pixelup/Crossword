import { LegalBody } from "./legal-body";
import { TermsContent } from "./terms-content";

/** The sidebar's contents, one per numbered section of the terms (section-01 … section-11). */
const sections = [
  "Provision of the Software",
  "Ownership",
  "Fees; Payments; Taxes",
  "Term; Termination",
  "Customer Data",
  "Representations and Warranties; Disclaimer",
  "Limitations of Liability",
  "Indemnification",
  "Confidentiality",
  "Platform-Specific Terms",
  "Miscellaneous",
];

/** The terms beside their contents, as the Privacy Policy (see LegalBody). */
export function TermsBody() {
  return (
    <LegalBody
      label="Terms of Service"
      updated="Last updated: October 26, 2026"
      summary="These terms govern access to and use of Crossword."
      sections={sections}
    >
      <TermsContent />
    </LegalBody>
  );
}
