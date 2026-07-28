export type Project = {
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    title: "Project One",
    description: "A short description of what this project does and the problem it solves.",
    tech: ["React", "Node.js", "PostgreSQL"],
    githubUrl: "https://github.com/yourusername/project-one",
  },
  {
    title: "Project Two",
    description: "A short description of what this project does and the problem it solves.",
    tech: ["Python", "Flask"],
    githubUrl: "https://github.com/yourusername/project-two",
  },
  {
    title: "Project Three",
    description: "A short description of what this project does and the problem it solves.",
    tech: ["Java", "Spring Boot"],
    githubUrl: "https://github.com/yourusername/project-three",
  },
];
