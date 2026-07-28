import { skills } from "@/data/skills";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-4xl px-6 py-16">
      <Reveal>
        <p className="font-mono text-sm text-accent">$ ls skills/</p>
        <h2 className="mt-2 text-2xl font-bold">Skills</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="font-mono text-sm text-muted">
                {group.category}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border px-2.5 py-1 font-mono text-xs transition-colors hover:border-accent hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
