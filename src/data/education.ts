export type EducationEntry = {
  degree: string;
  institution: string;
  affiliatedInstitute?: string;
  duration: string;
  cgpa: string;
  location?: string;
};

export const education: EducationEntry[] = [
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Government College University Faisalabad",
    affiliatedInstitute: "KAIMS International Institute, Multan",
    duration: "2021–2025",
    cgpa: "3.36/4.00",
    location: "Multan, Pakistan",
  },
];
