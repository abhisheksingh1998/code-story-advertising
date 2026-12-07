"use client";

import { MessageCircle, Phone } from "lucide-react";
import LeadForm from "@/components/forms/LeadForm";
import DecorativeBackdrop from "@/components/ui/DecorativeBackdrop";
import { siteConfig } from "@/data/site";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";

export default function QuickContact() {
  return (
    <section className="section-pad relative overflow-hidden">
      <div className="absolute inset-0 blood-gradient opacity-80" />
      <div className="absolute inset-0 grid-overlay opacity-30" />
      <DecorativeBackdrop intensity="subtle" />
      <div className="container-site relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Ready to write your growth story?"
            description="Share a few details and we’ll schedule a strategy conversation within 24 hours."
          />
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`tel:${siteConfig.phoneRaw}`} className="btn-ghost">
                <Phone size={16} /> {siteConfig.phone}
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <div className="border border-border bg-background/80 backdrop-blur p-6 md:p-8">
            <LeadForm compact />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
