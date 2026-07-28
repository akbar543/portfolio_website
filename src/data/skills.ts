export type SkillCategory = {
  category: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  { category: "Languages", items: ["Python", "Java", "C++", "TypeScript", "SQL"] },
  { category: "Frameworks", items: ["React", "Next.js", "Node.js", "Tailwind CSS"] },
  { category: "Tools", items: ["Git", "Docker", "Linux", "VS Code"] },
];
