import Reveal from "./Reveal";

const links = [
  { label: "Email", href: "mailto:you@example.com" },
  { label: "GitHub", href: "https://github.com/yourusername" },
  { label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-16">
      <Reveal>
        <p className="font-mono text-sm text-accent">$ ./contact.sh</p>
        <h2 className="mt-2 text-2xl font-bold">Get in touch</h2>
        <p className="mt-4 max-w-xl text-muted">
          Feel free to reach out — I&apos;m open to internships,
          collaborations, or just chatting about interesting projects.
        </p>
        <div className="mt-6 flex flex-wrap gap-4 font-mono text-sm">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              className="rounded-md border border-border px-4 py-2 hover:border-accent hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
