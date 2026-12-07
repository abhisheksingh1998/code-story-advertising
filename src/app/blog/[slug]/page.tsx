import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { blogs, getBlog } from "@/data/blogs";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlog(slug);
  if (!post) return { title: "Article" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlog(slug);
  if (!post) notFound();

  const others = blogs.filter((b) => b.slug !== post.slug).slice(0, 2);

  return (
    <article>
      <header className="relative pt-32 md:pt-40 pb-12 md:pb-16 border-b border-border overflow-hidden">
        <div className="absolute inset-0 blood-gradient" />
        <div className="absolute inset-0 grid-overlay opacity-40" />
        <div className="container-site relative px-5 md:px-8 max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-blood-bright mb-8"
          >
            <ArrowLeft size={14} /> Back to insights
          </Link>
          <div className="text-xs uppercase tracking-widest text-blood-bright mb-4">
            {post.category} · {post.readTime}
          </div>
          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight">
            {post.title}
          </h1>
          <p className="mt-5 text-muted">
            {post.date} · By {post.author}
          </p>
        </div>
      </header>

      <div className="section-pad">
        <div className="container-site max-w-3xl space-y-6">
          {post.content.map((para, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className="text-foreground/85 text-base md:text-lg leading-relaxed">
                {para}
              </p>
            </Reveal>
          ))}
        </div>
      </div>

      {others.length ? (
        <section className="section-pad border-t border-border bg-surface">
          <div className="container-site">
            <h2 className="font-display text-2xl font-bold mb-8">More insights</h2>
            <div className="grid md:grid-cols-2 gap-5">
              {others.map((b) => (
                <Link
                  key={b.slug}
                  href={`/blog/${b.slug}`}
                  className="border border-border bg-background p-6 hover:border-blood/50 transition-colors"
                >
                  <div className="text-xs text-blood-bright uppercase tracking-wider mb-2">
                    {b.category}
                  </div>
                  <h3 className="font-display text-xl font-semibold">{b.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </article>
  );
}
