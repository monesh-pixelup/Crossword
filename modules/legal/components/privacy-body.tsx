import { LegalBody } from "./legal-body";
import { PrivacyContent } from "./privacy-content";

/** The sidebar's contents, one per numbered section of the policy (section-01 … section-15). */
const sections = [
  "Personal Information We Collect",
  "How We Collect Personal Information",
  "How We Use Personal Information",
  "How We Share Personal Information",
  "Cookies and Similar Technologies",
  "How Long We Keep Personal Information",
  "How We Protect Personal Information",
  "International Transfers",
  "Your Rights and Choices",
  "Additional Information for Certain Regions",
  "AI Features and Automated Decision-Making",
  "Children’s Privacy",
  "Third-Party Sites and Services",
  "Changes to This Privacy Policy",
  "Contact Us",
];

/** Figma "Privacy" body (1662:7713): the policy beside its contents (see LegalBody). */
export function PrivacyBody() {
  return (
    <LegalBody
      label="Privacy Policy"
      updated="Last updated: October 26, 2026"
      summary="Our privacy policy outlines how we collect, use, and protect your personal information."
      sections={sections}
    >
      <PrivacyContent />
    </LegalBody>
  );
}
