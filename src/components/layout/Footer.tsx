import Link from "next/link";
import { navLinks, siteConfig } from "@/data/site";
import { services } from "@/data/services";

const socials = [
  {
    label: "Instagram",
    href: siteConfig.socials.instagram,
    path: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z",
  },
  {
    label: "LinkedIn",
    href: siteConfig.socials.linkedin,
    path: "M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zm7.5 0h3.8v2h.1c.5-1 1.8-2.1 3.8-2.1 4 0 4.8 2.6 4.8 6V23h-4v-7.1c0-1.7 0-3.9-2.4-3.9s-2.7 1.8-2.7 3.8V23h-4V8.5z",
  },
  {
    label: "X",
    href: siteConfig.socials.twitter,
    path: "M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.9-6.4L6.3 22H3.2l7.3-8.3L1 2h6.4l4.4 5.8L18.9 2zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20z",
  },
  {
    label: "YouTube",
    href: siteConfig.socials.youtube,
    path: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.8 15.5v-7l6.3 3.5-6.3 3.5z",
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface mt-auto">
      <div className="container-site section-pad !pb-10 !pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center bg-blood text-white font-display font-bold text-sm">
                CS
              </span>
              <span className="font-display font-bold text-lg">
                Code <span className="text-blood-bright">Story</span>
              </span>
            </Link>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              {siteConfig.tagline} Full-stack digital marketing for brands that refuse to blend in.
            </p>
            <div className="flex gap-3">
              {socials.map(({ label, href, path }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-border text-muted hover:text-foreground hover:border-blood transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-widest text-muted">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-foreground/80 hover:text-blood-bright transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-widest text-muted">
              Services
            </h4>
            <ul className="space-y-2.5">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-sm text-foreground/80 hover:text-blood-bright transition-colors"
                  >
                    {s.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold mb-4 text-sm uppercase tracking-widest text-muted">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-foreground/80">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-blood-bright transition-colors"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phoneRaw}`}
                  className="hover:text-blood-bright transition-colors"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="text-muted leading-relaxed">{siteConfig.address}</li>
              <li>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex mt-1 text-blood-bright hover:underline"
                >
                  Chat on WhatsApp →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-border flex flex-col md:flex-row gap-3 md:items-center md:justify-between text-xs text-muted">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p>Crafted for brands that want more than noise.</p>
        </div>
      </div>
    </footer>
  );
}
