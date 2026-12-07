"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDownRight, Play } from "lucide-react";
import DecorativeBackdrop from "@/components/ui/DecorativeBackdrop";
import { siteConfig } from "@/data/site";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-end overflow-hidden">
      <div className="absolute inset-0 z-0">
        <video
          className="h-full w-full object-cover scale-105"
          autoPlay
          muted
          loop
          playsInline
          poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1920' height='1080'%3E%3Crect fill='%23050505' width='1920' height='1080'/%3E%3C/svg%3E"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-editing-a-video-on-a-laptop-5630/1080p.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(176,16,32,0.35),transparent_50%)]" />
        <div className="absolute inset-0 grid-overlay opacity-40" />
        <DecorativeBackdrop intensity="subtle" className="opacity-70" />
      </div>

      <div className="relative z-10 container-site w-full px-5 md:px-8 pb-16 md:pb-24 pt-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-xs md:text-sm font-semibold uppercase tracking-[0.28em] text-blood-bright mb-6"
        >
          Digital Marketing Agency · Mumbai
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] max-w-5xl"
        >
          <span className="block text-foreground">Code Story</span>
          <span className="block text-gradient mt-1">Advertising LLP</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-6 max-w-xl text-muted text-base md:text-lg leading-relaxed"
        >
          {siteConfig.tagline} We craft brands, campaigns, and growth systems that turn attention into revenue.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link href="/contact" className="btn-primary">
            Book a Strategy Call
            <ArrowDownRight size={18} />
          </Link>
          <Link href="/services" className="btn-ghost">
            <Play size={16} className="text-blood-bright" />
            Explore Services
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-16 md:mt-20 flex flex-wrap gap-8 md:gap-14 text-sm"
        >
          {[
            { value: "120+", label: "Campaigns shipped" },
            { value: "4.8×", label: "Avg. ROAS lift" },
            { value: "38", label: "Brand partners" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-display text-2xl md:text-3xl font-bold text-foreground">
                {stat.value}
              </div>
              <div className="text-muted mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
