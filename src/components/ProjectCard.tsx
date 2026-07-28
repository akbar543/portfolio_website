import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="rounded-lg border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:border-accent hover:shadow-lg">
      <h3 className="font-semibold">{project.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {project.description}
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <li
            key={t}
            className="rounded-md border border-border px-2 py-0.5 font-mono text-xs text-muted"
          >
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-4 font-mono text-xs">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            github →
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            live demo →
          </a>
        )}
      </div>
    </div>
  );
}
