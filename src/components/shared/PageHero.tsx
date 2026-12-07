"use client";

import { motion } from "motion/react";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <section className="relative pt-32 md:pt-40 pb-16 md:pb-20 overflow-hidden border-b border-border">
      <div className="absolute inset-0 blood-gradient" />
      <div className="absolute inset-0 grid-overlay opacity-40" />
      <div className="container-site relative px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="accent-line" />
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-blood-bright">
              {eyebrow}
            </span>
          </div>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold max-w-4xl leading-[1.05]">
            {title}
          </h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-muted text-base md:text-lg leading-relaxed">
              {description}
            </p>
          ) : null}
        </motion.div>
      </div>
    </section>
  );
}
