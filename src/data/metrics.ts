export type ProofMetric = {
  id: string;
  value: string;
  label: string;
  detail: string;
};

export const proofMetrics: ProofMetric[] = [
  {
    id: "experience",
    value: "3 Years",
    label: "Professional IT Experience",
    detail: "Engineering production cross-platform mobile apps, mobile APIs, and digital systems.",
  },
  {
    id: "downloads",
    value: "1K+",
    label: "U-Track Lite Downloads",
    detail: "Over 1,000 production Google Play downloads for live vehicle fleet tracking application.",
  },
  {
    id: "performance",
    value: "~40%",
    label: "Faster U-Track Lite Loading",
    detail: "Cold-start loading improvement achieved via local SQLite caching and adaptive polling.",
  },
  {
    id: "releases",
    value: "Android & iOS",
    label: "Production Store Delivery",
    detail: "End-to-end publishing, signing, and guidelines on Google Play and Apple App Store.",
  },
];
