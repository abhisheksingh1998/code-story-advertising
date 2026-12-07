import type { Metadata } from "next";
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
import PageHero from "@/components/shared/PageHero";
import { services } from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Complete breakdown of Code Story Advertising LLP digital marketing services.",
};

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

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything your brand needs to grow—without the agency sprawl."
        description="From positioning to paid media, content to conversion—one team, one strategy, measurable outcomes."
      />

      <section className="section-pad">
        <div className="container-site space-y-5">
          {services.map((service, i) => {
            const Icon = icons[service.icon as keyof typeof icons] ?? Sparkles;
            return (
              <Reveal key={service.slug} delay={i * 0.04}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group grid md:grid-cols-[auto_1fr_auto] gap-6 items-start md:items-center border border-border bg-surface p-6 md:p-8 hover:border-blood/50 transition-colors"
                >
                  <div className="flex h-12 w-12 items-center justify-center border border-border bg-background text-blood-bright">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-semibold group-hover:text-blood-bright transition-colors">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-muted text-sm md:text-base leading-relaxed max-w-2xl">
                      {service.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.capabilities.slice(0, 3).map((c) => (
                        <span
                          key={c}
                          className="text-[11px] uppercase tracking-wider border border-border px-2.5 py-1 text-muted"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-foreground/70 group-hover:text-blood-bright">
                    Details <ArrowUpRight size={16} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>
    </>
  );
}
