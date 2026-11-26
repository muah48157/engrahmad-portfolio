export type RecognitionItem = {
  type: "Professional Recognition" | "Store Release Lifecycle" | "Certification";
  title: string;
  issuer: string;
  year?: string;
  detail: string;
};

export const achievements: RecognitionItem[] = [
  {
    type: "Professional Recognition",
    title: "Employee of the Month",
    issuer: "Bulk Bytes",
    detail:
      "Awarded Employee of the Month for exceptional engineering ownership, architecture standardisation, and mobile delivery execution.",
  },
  {
    type: "Professional Recognition",
    title: "Overall Performance Recognition",
    issuer: "Bulk Bytes",
    detail:
      "Recognized for high overall engineering performance, reliable cross-platform app delivery, and technical contributions across client products.",
  },
  {
    type: "Store Release Lifecycle",
    title: "Google Play & Apple App Store",
    issuer: "Google Play Console & App Store Connect",
    detail:
      "Managed production application publishing, app signing, store compliance guidelines, and release lifecycles across Android and iOS.",
  },
];

export const certifications: RecognitionItem[] = [
  {
    type: "Certification",
    title: "Soft Skills Training Program",
    issuer: "Pakistan Software Export Board / Ministry of IT & Telecom",
    year: "2026",
    detail:
      "Comprehensive professional communication, collaboration, and workplace effectiveness training program.",
  },
  {
    type: "Certification",
    title: "Search Engine Optimization",
    issuer: "DigiSkills.pk",
    year: "2024",
    detail:
      "Technical SEO, site performance optimization, keyword analysis, and content visibility training.",
  },
];
