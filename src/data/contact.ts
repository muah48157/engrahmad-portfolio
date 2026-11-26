export type ContactLink = {
  label: string;
  href: string;
};

export const profile = {
  name: "Muhammad Ahmad",
  initials: "MA",
  title: "Flutter Developer | Mobile Software Engineer",
  experienceYears: "3 years of professional IT experience",
  location: "Multan, Punjab, Pakistan",
  email: "muah48157@gmail.com",
  portfolio: "https://engrahmad.com",
  linkedin: "https://www.linkedin.com/in/muhammad-ahmad-cs6/",
  linkedinHandle: "muhammad-ahmad-cs6",
  github: "https://github.com/muah48157",
  githubHandle: "muah48157",
  resume: "/resume.pdf",
  availability: "Open to international remote and suitable Pakistani Flutter Developer opportunities.",
  shortAvailability: "Open to remote & Pakistani Flutter opportunities",
  summary:
    "Flutter Developer with 3 years of professional IT experience delivering cross-platform mobile applications for Android and iOS. Strong hands-on experience in Flutter, Dart, BLoC/Cubit, REST APIs, payment integrations, Firebase, maps/GPS and production app releases. Also experienced in building mobile-facing APIs using Node.js, Express.js, MongoDB and PHP, supporting end-to-end mobile product delivery.",
};

export const contact = {
  email: {
    label: "Email",
    href: `mailto:${profile.email}`,
  },
  social: [
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
  ] satisfies ContactLink[],
  portfolio: {
    label: "engrahmad.com",
    href: profile.portfolio,
  },
  resume: profile.resume,
};
