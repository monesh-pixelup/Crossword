import { LegalHero } from "./legal-hero";

/** The Terms of Service's hero, set like the Privacy Policy's: "Terms of Service", the "T" and "S" swashes. */
export function TermsHero() {
  return (
    <LegalHero
      id="terms"
      title={[
        ["T", "erms of "],
        ["S", "ervice"],
      ]}
    />
  );
}
