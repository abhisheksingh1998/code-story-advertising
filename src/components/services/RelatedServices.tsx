"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

export default function RelatedServices({ items }: { items: Service[] }) {
  if (!items.length) return null;

  return (
    <section className="section-pad border-t border-border bg-surface">
      <div className="container-site">
        <SectionHeading
          eyebrow="Related"
          title="Explore related services"
          description="Stack capabilities for a complete growth system."
        />
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((service, i) => (
            <Reveal key={service.slug} delay={i * 0.06}>
              <Link
                href={`/services/${service.slug}`}
                className="group block border border-border bg-background p-6 hover:border-blood/50 transition-colors h-full"
              >
                <h3 className="font-display text-xl font-semibold group-hover:text-blood-bright transition-colors">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-muted leading-relaxed">
                  {service.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-1 text-xs uppercase tracking-wider font-semibold">
                  View service <ArrowUpRight size={14} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
