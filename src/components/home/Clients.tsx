"use client";

import { clients } from "@/data/clients";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

export default function Clients() {
  const loop = [...clients, ...clients];

  return (
    <section className="section-pad !pb-10 overflow-hidden">
      <div className="container-site mb-10">
        <SectionHeading
          eyebrow="Partners"
          title="Trusted by ambitious brands"
          description="From category challengers to category leaders."
          align="center"
        />
      </div>

      <Reveal>
        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 z-10 bg-gradient-to-r from-background to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 z-10 bg-gradient-to-l from-background to-transparent" />
          <div className="marquee-track gap-4 py-2">
            {loop.map((name, i) => (
              <div
                key={`${name}-${i}`}
                className="flex h-16 min-w-[180px] items-center justify-center border border-border bg-surface px-6 text-sm font-display font-semibold tracking-wide text-muted hover:text-foreground hover:border-blood/40 transition-colors"
              >
                {name}
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
