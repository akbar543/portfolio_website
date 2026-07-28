export type EducationEntry = {
  school: string;
  degree: string;
  period: string;
  details?: string;
};

export type ExperienceEntry = {
  role: string;
  organization: string;
  period: string;
  description: string;
};

export const education: EducationEntry[] = [
  {
    school: "Your University",
    degree: "B.S. in Computer Science",
    period: "2023 — 2027",
    details: "Relevant coursework: Data Structures, Algorithms, Databases, Operating Systems",
  },
];

export const experience: ExperienceEntry[] = [
  {
    role: "Software Engineering Intern",
    organization: "Company Name",
    period: "Summer 2026",
    description: "Short description of your role and impact.",
  },
];
