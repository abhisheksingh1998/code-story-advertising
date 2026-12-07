"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import DecorativeBackdrop from "@/components/ui/DecorativeBackdrop";
import { Parallax, Reveal, SectionHeading } from "@/components/ui/Reveal";

export default function AboutSnippet() {
  return (
    <section className="section-pad relative overflow-hidden">
      <DecorativeBackdrop intensity="medium" />
      <div className="container-site relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <SectionHeading
            eyebrow="About Us"
            title="We write the next chapter of your brand."
            description="Code Story Advertising LLP is a performance-minded creative agency. We fuse strategy, design, media, and storytelling into one growth engine."
          />
          <Reveal delay={0.15}>
            <ul className="mt-8 space-y-4">
              {[
                "Brand systems with commercial teeth",
                "Paid & organic channels under one roof",
                "Creative that is tested, not guessed",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-foreground/90">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-blood-bright" />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 mt-8 text-blood-bright font-semibold hover:gap-3 transition-all"
            >
              Our full story <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        <Parallax speed={0.15} className="relative">
          <div className="relative aspect-[4/5] md:aspect-square overflow-hidden border border-border bg-surface-2">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(225,29,46,0.45),transparent_45%),linear-gradient(160deg,#1a0508,#0a0a0a_60%)]" />
            <div className="absolute inset-0 grid-overlay" />
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
              <p className="font-display text-3xl md:text-4xl font-bold leading-tight">
                Strategy.
                <br />
                Story.
                <br />
                <span className="text-blood-bright">Scale.</span>
              </p>
              <p className="mt-4 text-muted text-sm max-w-xs">
                From first impression to final conversion—every touchpoint engineered.
              </p>
            </div>
            <div className="absolute top-6 right-6 border border-blood/40 bg-background/40 backdrop-blur px-3 py-1.5 text-xs uppercase tracking-widest text-blood-bright">
              Est. 2018
            </div>
          </div>
        </Parallax>
      </div>
    </section>
  );
}
