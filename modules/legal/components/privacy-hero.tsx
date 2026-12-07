import { LegalHero } from "./legal-hero";

/** Figma "Privacy" hero (1662:5332): "Privacy Policy", each "P" a swash (see LegalHero). */
export function PrivacyHero() {
  return (
    <LegalHero
      id="privacy"
      title={[
        ["P", "rivacy "],
        ["P", "olicy"],
      ]}
    />
  );
}
