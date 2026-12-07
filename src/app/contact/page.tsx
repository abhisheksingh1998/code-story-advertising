import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import LeadForm from "@/components/forms/LeadForm";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Code Story Advertising LLP—inquiry form, office location, email, WhatsApp, and call.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s build something that converts."
        description="Tell us about your brand, goals, and timeline. We’ll respond within one business day."
      />

      <section className="section-pad">
        <div className="container-site grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16">
          <Reveal>
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-2xl font-bold mb-6">
                  Reach us directly
                </h2>
                <ul className="space-y-5">
                  <li className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-border text-blood-bright">
                      <Mail size={18} />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted mb-1">
                        Email
                      </p>
                      <a
                        href={`mailto:${siteConfig.email}`}
                        className="hover:text-blood-bright transition-colors"
                      >
                        {siteConfig.email}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-border text-blood-bright">
                      <Phone size={18} />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted mb-1">
                        Call
                      </p>
                      <a
                        href={`tel:${siteConfig.phoneRaw}`}
                        className="hover:text-blood-bright transition-colors"
                      >
                        {siteConfig.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-border text-blood-bright">
                      <MessageCircle size={18} />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted mb-1">
                        WhatsApp
                      </p>
                      <a
                        href={siteConfig.whatsapp}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-blood-bright transition-colors"
                      >
                        Message us instantly
                      </a>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-border text-blood-bright">
                      <MapPin size={18} />
                    </span>
                    <div>
                      <p className="text-xs uppercase tracking-wider text-muted mb-1">
                        Office
                      </p>
                      <p className="text-foreground/85 leading-relaxed max-w-xs">
                        {siteConfig.address}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="border border-border bg-surface p-6">
                <p className="font-display text-lg font-semibold">Prefer a quick chat?</p>
                <p className="text-sm text-muted mt-2 mb-4">
                  Jump on WhatsApp or call—we’ll point you to the right strategist.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a href={siteConfig.whatsapp} className="btn-primary" target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                  <a href={`tel:${siteConfig.phoneRaw}`} className="btn-ghost">
                    Call now
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="border border-border bg-surface p-6 md:p-8">
              <h2 className="font-display text-2xl font-bold mb-2">Inquiry form</h2>
              <p className="text-sm text-muted mb-8">
                Share as much context as you can—we’ll come prepared.
              </p>
              <LeadForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
