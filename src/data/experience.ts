export type ExperienceProject = {
  name: string;
  summary: string;
  highlights: string[];
  stack: string[];
  metric?: string;
  status?: string;
};

export type ExperienceEntry = {
  company: string;
  role: string;
  employmentType?: string;
  dates: string;
  location: string;
  summary: string;
  responsibilities: string[];
  capabilities: string[];
  projects: ExperienceProject[];
};

export const experience: ExperienceEntry[] = [
  {
    company: "Bulk Bytes",
    role: "Flutter Developer",
    employmentType: "Full-time",
    dates: "January 2024 – Present",
    location: "Multan, Pakistan",
    summary:
      "Engineering production Android and iOS mobile applications with Flutter, implementing clean architecture, managing dual app-store publishing lifecycles, and developing supporting mobile-facing backend APIs.",
    responsibilities: [
      "Develop and maintain production Android and iOS applications.",
      "Implement BLoC/Cubit, GetX and Clean Architecture.",
      "Integrate REST APIs, authentication, Firebase, Supabase and local persistence.",
      "Implement Google Play Billing, Apple In-App Purchase, Stripe and Square payments.",
      "Develop GPS tracking, maps and real-time location features.",
      "Develop supporting mobile APIs using Node.js, Express.js, MongoDB and PHP.",
      "Manage app publishing, debugging, performance optimization and production maintenance.",
    ],
    capabilities: [
      "Android & iOS Production Delivery",
      "BLoC/Cubit & Clean Architecture",
      "REST APIs & Mobile Backend Support",
      "In-App Purchases & Payments",
      "GPS Tracking & Live Maps",
      "Play Console & App Store Connect Releases",
    ],
    projects: [
      {
        name: "MRCP Syndrome",
        summary:
          "Production medical learning platform featuring dual-store purchase compliance and protected content delivery.",
        highlights: [
          "Architected the Flutter client and personally managed dual releases on Google Play and Apple App Store.",
          "Integrated Stripe on Android and Apple In-App Purchase with StoreKit on iOS for course commerce.",
          "Engineered biometric safeguards, protected video streaming, and completed migration to self-hosted Hetzner HLS infrastructure.",
        ],
        stack: ["Flutter", "BLoC/Cubit", "Dio", "Stripe", "StoreKit", "VdoCipher", "HLS"],
        status: "Production app · Hetzner HLS video migration completed",
      },
      {
        name: "U-Track Lite",
        summary:
          "Live vehicle fleet tracking product with adaptive networking, offline caching, and animated route visualization.",
        highlights: [
          "Built and published the complete mobile application to Google Play, surpassing 1,000+ downloads.",
          "Delivered an approximate 40% load-time improvement through local SQLite persistence and adaptive polling.",
          "Implemented real-time GPS telemetry, custom Google Maps markers, animated polyline replay, and FCM alerts.",
        ],
        stack: ["Flutter", "BLoC/Cubit", "Dio", "SQLite", "Google Maps", "FCM"],
        metric: "1K+ Google Play downloads · ~40% Load-Time Improvement",
        status: "Google Play release",
      },
      {
        name: "DYS / Diyosa",
        summary:
          "Mobile lifestyle commerce and media application with backend API integration and mobile checkout.",
        highlights: [
          "Built the mobile application and supporting PHP APIs, publishing the product to Google Play.",
          "Integrated Square In-App Payments alongside WooCommerce product catalog and checkout flows.",
          "Engineered authenticated media streaming and administrative product management workflows.",
        ],
        stack: ["Flutter", "BLoC", "PHP APIs", "WooCommerce", "Square"],
        status: "Google Play release",
      },
      {
        name: "Quick Invoices",
        summary:
          "Focused small-business billing and document creation application with cloud synchronization.",
        highlights: [
          "Engineered and published the focused invoicing application to Google Play for small-business clients.",
          "Implemented tax calculation, discount structures, partial payments, and client balance tracking.",
          "Connected Firebase Auth and Cloud Firestore for cross-device sync with on-device PDF generation.",
        ],
        stack: ["Flutter", "Cubit/BLoC", "Firebase Auth", "Firestore", "PDF"],
        status: "Google Play release",
      },
    ],
  },
  {
    company: "Techtrech",
    role: "SEO Specialist",
    employmentType: "Full-time",
    dates: "January 2023 – December 2023",
    location: "Multan, Pakistan",
    summary:
      "Executed search engine optimization, technical website audits, WordPress optimization, keyword research, and organic search visibility improvements.",
    responsibilities: [
      "Conducted comprehensive search engine optimization and technical website audits.",
      "Executed WordPress performance optimization, structural adjustments, and schema markup.",
      "Performed in-depth keyword research, competitor analysis, and website visibility improvements.",
    ],
    capabilities: [
      "Technical SEO & Audits",
      "WordPress Optimization",
      "Keyword Research & Strategy",
      "Search Visibility Analysis",
    ],
    projects: [],
  },
];
