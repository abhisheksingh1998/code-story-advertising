import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import PageHero from "@/components/shared/PageHero";
import RelatedServices from "@/components/services/RelatedServices";
import {
  getRelatedServices,
  getService,
  services,
} from "@/data/services";
import { Reveal } from "@/components/ui/Reveal";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.title,
    description: service.excerpt,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = getRelatedServices(service.related);

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.description}
      />

      <section className="section-pad">
        <div className="container-site grid lg:grid-cols-2 gap-12 lg:gap-16">
          <Reveal>
            <h2 className="font-display text-3xl font-bold mb-6">Capabilities</h2>
            <ul className="space-y-3">
              {service.capabilities.map((item) => (
                <li key={item} className="flex items-start gap-3 text-foreground/90">
                  <Check className="text-blood-bright shrink-0 mt-0.5" size={18} />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-3xl font-bold mb-6">Benefits</h2>
            <div className="grid gap-4">
              {service.benefits.map((b) => (
                <div
                  key={b}
                  className="border border-border bg-surface px-5 py-4 text-sm md:text-base"
                >
                  {b}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-surface border-y border-border">
        <div className="container-site">
          <Reveal>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-10">
              How we work
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.workflow.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.06}>
                <div className="border border-border bg-background p-6 h-full">
                  <div className="font-display text-blood-bright text-sm tracking-widest mb-4">
                    {step.step}
                  </div>
                  <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <Link href="/contact" className="btn-primary mt-12 inline-flex">
              Start this engagement
            </Link>
          </Reveal>
        </div>
      </section>

      <RelatedServices items={related} />
    </>
  );
}
