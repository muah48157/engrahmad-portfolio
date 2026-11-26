export type Skill = {
  name: string;
  featured?: boolean;
};

export type SkillGroup = {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "core-mobile",
    title: "Core Mobile Engineering",
    description:
      "Cross-platform mobile development delivering fluid native interfaces across Android and iOS.",
    skills: [
      { name: "Flutter", featured: true },
      { name: "Dart", featured: true },
      { name: "Android", featured: true },
      { name: "iOS", featured: true },
      { name: "Cross-Platform Development" },
    ],
  },
  {
    id: "architecture-state",
    title: "Architecture and State Management",
    description:
      "Production design patterns keeping enterprise mobile applications scalable, modular, and maintainable.",
    skills: [
      { name: "BLoC", featured: true },
      { name: "Cubit", featured: true },
      { name: "GetX" },
      { name: "Clean Architecture", featured: true },
      { name: "Feature-First Architecture" },
      { name: "Repository Pattern" },
    ],
  },
  {
    id: "apis-backend",
    title: "APIs and Backend",
    description:
      "Full API integration and supporting backend service engineering for mobile-first products.",
    skills: [
      { name: "REST APIs", featured: true },
      { name: "Dio", featured: true },
      { name: "JWT" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "PHP" },
      { name: "Socket.IO" },
    ],
  },
  {
    id: "cloud-persistence",
    title: "Cloud and Persistence",
    description:
      "Cloud databases, offline-first local storage, authentication, and secure client synchronization.",
    skills: [
      { name: "Firebase", featured: true },
      { name: "Firestore" },
      { name: "Supabase" },
      { name: "SQLite", featured: true },
      { name: "SharedPreferences" },
    ],
  },
  {
    id: "mobile-payments",
    title: "Mobile Payments",
    description:
      "Dual-ecosystem store billing and commercial payment gateways integrated into production checkout flows.",
    skills: [
      { name: "Google Play Billing", featured: true },
      { name: "Google In-App Purchase" },
      { name: "Apple In-App Purchase", featured: true },
      { name: "StoreKit" },
      { name: "Stripe", featured: true },
      { name: "Square" },
    ],
  },
  {
    id: "maps-media",
    title: "Maps and Media",
    description:
      "Interactive location systems, fleet tracking, media streaming, and document workflows.",
    skills: [
      { name: "Google Maps", featured: true },
      { name: "FlutterMap" },
      { name: "GPS Tracking", featured: true },
      { name: "HLS" },
      { name: "VdoCipher" },
      { name: "FFmpeg" },
      { name: "PDF Generation" },
    ],
  },
  {
    id: "deployment-tools",
    title: "Deployment and Tools",
    description:
      "App store release management, version control, hosting, and production infrastructure.",
    skills: [
      { name: "Google Play Console", featured: true },
      { name: "App Store Connect", featured: true },
      { name: "Git", featured: true },
      { name: "GitHub" },
      { name: "Hetzner" },
    ],
  },
  {
    id: "additional-engineering",
    title: "Additional Engineering",
    description:
      "Systems programming, desktop runtimes, and specialized local AI speech-to-text models.",
    skills: [
      { name: "Tauri" },
      { name: "Rust" },
      { name: "OpenAI" },
      { name: "Whisper" },
    ],
  },
];
