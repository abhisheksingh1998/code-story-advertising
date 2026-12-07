"use client";

import Link from "next/link";
import {
  Clapperboard,
  MonitorSmartphone,
  Search,
  Share2,
  Sparkles,
  Target,
  Users,
  Workflow,
  ArrowUpRight,
} from "lucide-react";
import { services } from "@/data/services";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

const icons = {
  Sparkles,
  Target,
  Share2,
  Search,
  MonitorSmartphone,
  Clapperboard,
  Users,
  Workflow,
} as const;

export default function ServicesGrid({ limit }: { limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;

  return (
    <section className="section-pad bg-surface border-y border-border">
      <div className="container-site">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Services"
            title="Full-stack growth. Zero fluff."
            description="Strategy, creative, media, and experience—built to compound."
          />
          <Reveal delay={0.1}>
            <Link href="/services" className="btn-ghost shrink-0">
              All services <ArrowUpRight size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
          {list.map((service, i) => {
            const Icon = icons[service.icon as keyof typeof icons] ?? Sparkles;
            return (
              <Reveal key={service.slug} delay={i * 0.05} className="bg-surface">
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col p-6 md:p-7 hover:bg-surface-2 transition-colors"
                >
                  <Icon
                    className="text-blood-bright mb-6 group-hover:scale-110 transition-transform"
                    size={22}
                  />
                  <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-blood-bright transition-colors">
                    {service.shortTitle}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed flex-1">
                    {service.excerpt}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-foreground/70 group-hover:text-blood-bright">
                    Explore <ArrowUpRight size={14} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
