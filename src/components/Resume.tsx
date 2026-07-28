import { education, experience } from "@/data/experience";
import Reveal from "./Reveal";

export default function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-4xl px-6 py-16">
      <Reveal>
        <p className="font-mono text-sm text-accent">$ cat resume.md</p>
        <h2 className="mt-2 text-2xl font-bold">Resume</h2>

        <div className="mt-8">
          <h3 className="font-mono text-sm text-muted">Education</h3>
          <div className="mt-3 space-y-4">
            {education.map((entry) => (
              <div key={entry.school}>
                <p className="font-semibold">{entry.degree}</p>
                <p className="text-sm text-muted">
                  {entry.school} · {entry.period}
                </p>
                {entry.details && (
                  <p className="mt-1 text-sm text-muted">{entry.details}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h3 className="font-mono text-sm text-muted">Experience</h3>
          <div className="mt-3 space-y-4">
            {experience.map((entry) => (
              <div key={entry.role + entry.organization}>
                <p className="font-semibold">{entry.role}</p>
                <p className="text-sm text-muted">
                  {entry.organization} · {entry.period}
                </p>
                <p className="mt-1 text-sm text-muted">{entry.description}</p>
              </div>
            ))}
          </div>
        </div>

        <a
          href="/resume.pdf"
          className="mt-8 inline-block rounded-md border border-border px-4 py-2 font-mono text-sm hover:border-accent hover:text-accent transition-colors"
        >
          download_resume()
        </a>
      </Reveal>
    </section>
  );
}
