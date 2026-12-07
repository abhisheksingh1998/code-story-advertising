import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import { blogs } from "@/data/blogs";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Insights",
  description: "Blog and insights from Code Story Advertising LLP.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Ideas that sharpen your next campaign."
        description="Practical thinking on brand, growth, content, and the channels that move numbers."
      />

      <section className="section-pad">
        <div className="container-site grid md:grid-cols-2 gap-6">
          {blogs.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.06}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col border border-border bg-surface overflow-hidden hover:border-blood/50 transition-colors"
              >
                <div className="aspect-[16/9] bg-gradient-to-br from-blood-deep via-surface-2 to-background relative">
                  <div className="absolute inset-0 grid-overlay opacity-40" />
                  <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-background/70 backdrop-blur px-2.5 py-1 text-blood-bright border border-border">
                    {post.category}
                  </span>
                </div>
                <div className="p-6 md:p-8 flex flex-1 flex-col">
                  <div className="text-xs text-muted mb-3">
                    {post.date} · {post.readTime} · {post.author}
                  </div>
                  <h2 className="font-display text-2xl font-semibold leading-snug group-hover:text-blood-bright transition-colors">
                    {post.title}
                  </h2>
                  <p className="mt-3 text-muted text-sm leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold">
                    Read more <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
