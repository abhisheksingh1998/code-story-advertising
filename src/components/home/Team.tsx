"use client";

import { team } from "@/data/team";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

const accents = [
  "from-blood-deep/80 to-surface",
  "from-[#3a0a10] to-surface",
  "from-[#1a0508] to-surface-2",
  "from-blood/40 to-surface",
];

export default function Team() {
  return (
    <section className="section-pad">
      <div className="container-site">
        <SectionHeading
          eyebrow="Team"
          title="The minds behind the story"
          description="Strategists, creatives, and growth operators who sweat the details."
        />

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={i * 0.08}>
              <article className="group border border-border bg-surface overflow-hidden">
                <div
                  className={`aspect-[4/5] bg-gradient-to-b ${accents[i % accents.length]} relative`}
                >
                  <div className="absolute inset-0 opacity-30 grid-overlay" />
                  <div className="absolute inset-0 flex items-end p-5">
                    <div className="font-display text-5xl font-bold text-white/15 group-hover:text-blood-bright/30 transition-colors">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-display font-semibold text-lg">{member.name}</h3>
                  <p className="text-blood-bright text-xs uppercase tracking-wider mt-1">
                    {member.role}
                  </p>
                  <p className="text-muted text-sm mt-3 leading-relaxed">{member.bio}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
