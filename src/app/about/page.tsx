import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import Team from "@/components/home/Team";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "The brand story, vision, mission, and culture behind Code Story Advertising LLP.",
};

const values = [
  {
    title: "Clarity over clutter",
    body: "We cut through noise. Every message, creative, and channel choice has a job.",
  },
  {
    title: "Craft meets commerce",
    body: "Beautiful work that doesn’t convert is incomplete. We hold both standards.",
  },
  {
    title: "Radical ownership",
    body: "We treat your pipeline like ours—transparent reporting, honest counsel, relentless iteration.",
  },
  {
    title: "Curiosity as culture",
    body: "Platforms shift. Audiences evolve. We stay students of culture and technology.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="A studio built to make brands unforgettable—and unstoppable."
        description="Code Story Advertising LLP started with a simple belief: the best marketing feels like a great story and performs like a sharp machine."
      />

      <section className="section-pad">
        <div className="container-site grid lg:grid-cols-2 gap-12 lg:gap-20">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold">
              Our brand story
            </h2>
            <div className="mt-6 space-y-4 text-muted leading-relaxed">
              <p>
                Founded in Mumbai, Code Story grew from a boutique creative desk into a full-stack digital marketing agency. We saw too many brands forced to choose between agencies that make beautiful work and agencies that make numbers move.
              </p>
              <p>
                We refused that tradeoff. Today we partner with founders and marketing leaders who want narrative power and measurable growth in the same engagement—brand systems, performance media, content, web, and automation under one roof.
              </p>
              <p>
                Every client engagement is a new chapter. Our job is to make sure it’s the one your market remembers.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid gap-5">
              <div className="border border-border bg-surface p-7">
                <p className="text-xs uppercase tracking-widest text-blood-bright mb-3">
                  Vision
                </p>
                <p className="font-display text-xl md:text-2xl font-semibold leading-snug">
                  To be the growth partner brands trust when the story—and the stakes—matter.
                </p>
              </div>
              <div className="border border-border bg-surface p-7">
                <p className="text-xs uppercase tracking-widest text-blood-bright mb-3">
                  Mission
                </p>
                <p className="font-display text-xl md:text-2xl font-semibold leading-snug">
                  Craft high-converting brand experiences and campaigns that turn attention into lasting commercial advantage.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-surface border-y border-border">
        <div className="container-site">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-10">
              Agency culture
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="border border-border bg-background p-6 h-full">
                  <div className="text-blood-bright font-display text-sm mb-3">
                    0{i + 1}
                  </div>
                  <h3 className="font-display text-xl font-semibold">{v.title}</h3>
                  <p className="mt-3 text-muted text-sm leading-relaxed">{v.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="mt-12 flex flex-wrap gap-4">
              <Link href="/services" className="btn-primary">
                See our services
              </Link>
              <Link href="/contact" className="btn-ghost">
                Work with us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Team />
    </>
  );
}
