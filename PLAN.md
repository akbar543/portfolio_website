# Portfolio Website — Project Plan

## Overview
A personal portfolio website for a Computer Science student to showcase projects, skills, resume/experience, and contact information. Built with a dark, techy/terminal-inspired aesthetic, light/dark mode toggle, and smooth animations.

## Goals
- Present projects, skills, and background in a clean, professional way to recruiters/employers.
- Reflect a CS/developer identity through design (terminal/code-inspired visuals).
- Be easy to update with new projects and content over time.
- Deploy live on Vercel with a shareable URL.

## Tech Stack
- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion (scroll reveals, hover effects, page/section transitions)
- **Icons:** lucide-react or react-icons
- **Fonts:** A monospace font (e.g. JetBrains Mono / Fira Code) for headings/accents + a clean sans-serif for body text
- **Blog/content:** MDX (`next-mdx-remote` or `@next/mdx`) + `gray-matter` (frontmatter parsing) + `@tailwindcss/typography` (post styling) + `rehype-pretty-code`/Shiki (code block syntax highlighting)
- **Deployment:** Vercel (auto-deploy from GitHub repo)
- **Content:** Placeholder text/data initially, structured so it's easy to swap in real content later (e.g. a `data/` folder with typed objects for projects, skills, experience)

## Design Direction
- **Theme:** Dark, techy/terminal-inspired
  - Dark background as default, with a light theme available via toggle
  - Monospace accents (section labels like `~/about`, `$ whoami`, blinking cursor effects, code-block styling)
  - Subtle terminal/code motifs (e.g. syntax-highlight-style color accents, glowing/neon highlight color used sparingly)
- **Dark/Light toggle:** Persisted via `localStorage`, respects system preference by default (`prefers-color-scheme`)
- **Animations:**
  - Scroll-triggered fade/slide-ins for sections (Framer Motion `whileInView`)
  - Hover effects on project cards and buttons
  - Smooth theme-toggle transition
  - Optional: typing/terminal-cursor animation in the hero section

## Site Structure / Sections

1. **Hero / About Me**
   - Name, short tagline (e.g. "CS Student | Aspiring Software Engineer")
   - Short bio / intro paragraph
   - Profile photo or avatar (placeholder initially)
   - Call-to-action buttons (View Projects, Download Resume, Contact Me)
   - Social links (GitHub, LinkedIn, email)

2. **Skills / Tech Stack**
   - Grouped by category: Languages, Frameworks/Libraries, Tools, Databases, etc.
   - Icon + label grid or animated tag list
   - Placeholder skills to start (e.g. Python, Java, C++, JavaScript/TypeScript, React, Git, SQL)

3. **Projects Showcase**
   - Grid/list of project cards
   - Each card: title, short description, tech stack tags, GitHub link, live demo link (if any), screenshot/thumbnail
   - Placeholder for 3–6 projects to start
   - Optional filter by tech/category

4. **Resume + Experience**
   - Education timeline (degree, university, graduation year, relevant coursework)
   - Experience/internship timeline (if any) — company, role, dates, description
   - Downloadable resume PDF button (`/resume.pdf` placeholder file)

5. **Blog** (optional section)
   - Public by default — statically generated pages (e.g. `/blog/post-slug`), fully indexable by Google
   - List of blog posts (title, date, short excerpt)
   - Individual post pages using Markdown/MDX
   - Placeholder posts to start (e.g. "Hello World", a CS topic writeup)
   - **Content workflow:** posts are plain Markdown/MDX files in `src/content/blog/`, written locally (e.g. in Obsidian, with the vault pointed at that folder) and published via `git commit` + push — no CMS, database, or admin login required
     - Obsidian settings: disable wikilinks, use standard relative-path Markdown links/images so files render correctly on the web
     - Set Obsidian's attachment folder to `public/images/blog/` so images land in the right place automatically
   - **SEO:** per-post metadata (`title`, `description`, Open Graph tags) generated from frontmatter via `generateMetadata`; auto-generated `sitemap.xml` (`src/app/sitemap.ts`) submitted to Google Search Console; `draft: true` frontmatter flag for `noindex`/unlisted posts
   - **Styling:** `@tailwindcss/typography` (`prose` / `prose-invert` classes) themed to match the site's terminal aesthetic (fonts, link/accent colors, code blocks); `rehype-pretty-code`/Shiki for syntax-highlighted code blocks matching the dark theme; custom MDX component overrides for `<a>` (external links open in new tab) and `<img>` (Next.js `<Image>` optimization)

6. **Contact**
   - Contact form (name, email, message) — can start as a `mailto:` link or simple form wired to a service like Formspree/Resend later
   - Direct links: email, GitHub, LinkedIn, (optionally X/Twitter, Discord)

## Project Structure (proposed)
```
portfolio_website/
├── PLAN.md
├── public/
│   ├── resume.pdf
│   └── images/ (project screenshots, avatar)
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx              # Home (Hero, Skills, Projects preview, Contact)
│   │   ├── projects/page.tsx     # Full projects list (optional)
│   │   ├── blog/
│   │   │   ├── page.tsx
│   │   │   └── [slug]/page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── Hero.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── Resume.tsx
│   │   ├── Contact.tsx
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ThemeToggle.tsx
│   ├── data/
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   └── experience.ts
│   ├── content/
│   │   └── blog/                 # .mdx post files (Obsidian vault points here)
│   └── lib/
│       └── theme.ts
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── package.json
```

## Build Phases

1. **Setup**
   - Scaffold Next.js + TypeScript + Tailwind project
   - Configure fonts, base theme (dark/light color tokens), and layout shell (Navbar, Footer)
   - Set up dark/light mode toggle with persistence

2. **Core Sections**
   - Build Hero, Skills, Projects, Resume, Contact components with placeholder data
   - Wire up `data/` files so content is centralized and easy to edit

3. **Polish**
   - Add Framer Motion animations (scroll reveals, hover states, hero typing effect)
   - Responsive design pass (mobile, tablet, desktop)
   - Accessibility pass (semantic HTML, alt text, keyboard nav, color contrast in both themes)

4. **Blog (optional)**
   - Add Markdown/MDX support
   - Build blog list + individual post pages

5. **Deployment**
   - Push to GitHub
   - Connect repo to Vercel, deploy
   - Set up custom domain (optional, later)

## Open Items / Content Needed From You Later
- Real bio/tagline text
- Real project details (titles, descriptions, tech, links, screenshots)
- Real skills list
- Education & experience details
- Resume PDF file
- Profile photo
- Social/contact links (GitHub, LinkedIn, email)
- Blog post topics (if pursuing blog)

## Next Step
Scaffold the Next.js + Tailwind project structure per the phases above, starting with Setup.
