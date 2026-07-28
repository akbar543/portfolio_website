export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-4xl px-6 py-8 font-mono text-xs text-muted">
        <p>© {new Date().getFullYear()} Your Name — built with Next.js & Tailwind</p>
      </div>
    </footer>
  );
}
