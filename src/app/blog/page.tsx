import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Blog — Your Name",
  description: "Writeups on projects, coursework, and things I'm learning.",
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <Reveal>
        <p className="font-mono text-sm text-accent">$ ls blog/</p>
        <h1 className="mt-2 text-2xl font-bold">Blog</h1>

        {posts.length === 0 && (
          <p className="mt-6 text-muted">No posts yet — check back soon.</p>
        )}

        <div className="mt-8 space-y-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="block rounded-lg border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-accent hover:shadow-lg"
            >
              <p className="font-mono text-xs text-muted">
                {new Date(post.frontmatter.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <h2 className="mt-1 font-semibold">{post.frontmatter.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {post.frontmatter.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
