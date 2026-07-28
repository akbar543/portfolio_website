import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-24">
      <Reveal>
        <p className="font-mono text-sm text-accent">$ whoami</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Your Name
        </h1>
        <p className="mt-2 font-mono text-lg text-muted">
          CS Student · Aspiring Software Engineer
        </p>
        <p className="mt-6 max-w-xl leading-relaxed text-muted">
          I&apos;m a computer science student who enjoys building things for
          the web and solving problems with code. This is a placeholder bio —
          swap it out with a couple of sentences about your interests and
          goals.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-md bg-accent px-4 py-2 font-mono text-sm text-background hover:opacity-90 transition-opacity"
          >
            view_projects()
          </a>
          <a
            href="/resume.pdf"
            className="rounded-md border border-border px-4 py-2 font-mono text-sm hover:border-accent hover:text-accent transition-colors"
          >
            download_resume()
          </a>
          <a
            href="#contact"
            className="rounded-md border border-border px-4 py-2 font-mono text-sm hover:border-accent hover:text-accent transition-colors"
          >
            contact_me()
          </a>
        </div>
      </Reveal>
    </section>
  );
}
