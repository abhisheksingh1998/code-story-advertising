"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogs } from "@/data/blogs";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

export default function BlogPreview() {
  return (
    <section className="section-pad bg-surface border-y border-border">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Insights"
            title="Recent thinking from the studio"
            description="Growth lessons, brand craft, and channel playbooks."
          />
          <Reveal>
            <Link href="/blog" className="btn-ghost">
              All insights <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {blogs.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link
                href={`/blog/${post.slug}`}
                className="group flex h-full flex-col border border-border bg-background hover:border-blood/50 transition-colors overflow-hidden"
              >
                <div className="aspect-[16/10] bg-gradient-to-br from-blood-deep via-surface-2 to-background relative">
                  <div className="absolute inset-0 grid-overlay opacity-50" />
                  <span className="absolute top-4 left-4 text-[10px] uppercase tracking-widest bg-background/70 backdrop-blur px-2.5 py-1 text-blood-bright border border-border">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="text-xs text-muted mb-3">
                    {post.date} · {post.readTime}
                  </div>
                  <h3 className="font-display text-xl font-semibold leading-snug group-hover:text-blood-bright transition-colors">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed flex-1">
                    {post.excerpt}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-foreground/80">
                    Read article <ArrowUpRight size={14} />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
