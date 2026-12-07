export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  description: string;
  icon: string;
  capabilities: string[];
  workflow: { step: string; title: string; detail: string }[];
  benefits: string[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "brand-strategy",
    title: "Brand Strategy & Identity",
    shortTitle: "Brand Strategy",
    excerpt:
      "Positioning, messaging, and visual systems that make your brand unmistakable.",
    description:
      "We dig into your market, audience, and ambition to build a brand platform that wins attention and trust—then translate it into a cohesive identity system across every touchpoint.",
    icon: "Sparkles",
    capabilities: [
      "Brand audits & competitive mapping",
      "Positioning & messaging frameworks",
      "Visual identity systems",
      "Brand guidelines & asset kits",
      "Naming & verbal identity",
      "Go-to-market brand launches",
    ],
    workflow: [
      {
        step: "01",
        title: "Discover",
        detail: "Stakeholder interviews, audience research, and category audit.",
      },
      {
        step: "02",
        title: "Define",
        detail: "Positioning, promise, personality, and narrative pillars.",
      },
      {
        step: "03",
        title: "Design",
        detail: "Identity systems, typography, color, motion, and brand assets.",
      },
      {
        step: "04",
        title: "Deploy",
        detail: "Guidelines, templates, and rollout across digital & offline.",
      },
    ],
    benefits: [
      "Clear differentiation in crowded markets",
      "Consistent brand experience everywhere",
      "Faster creative production with systems",
      "Higher recall and conversion lift",
    ],
    related: ["social-media", "web-experience", "creative-production"],
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    shortTitle: "Paid Media",
    excerpt:
      "Precision paid media across Meta, Google, LinkedIn, and emerging platforms.",
    description:
      "We engineer full-funnel paid systems that turn spend into measurable pipeline—creative testing, audience intelligence, and relentless optimization.",
    icon: "Target",
    capabilities: [
      "Meta & Instagram Ads",
      "Google Search & Performance Max",
      "LinkedIn B2B demand gen",
      "Retargeting & CRM audiences",
      "Creative testing frameworks",
      "Attribution & reporting dashboards",
    ],
    workflow: [
      {
        step: "01",
        title: "Audit",
        detail: "Account health, tracking, and funnel gaps assessed.",
      },
      {
        step: "02",
        title: "Architect",
        detail: "Campaign structure, offers, and measurement plan.",
      },
      {
        step: "03",
        title: "Launch",
        detail: "Creative variants live with rigorous A/B protocols.",
      },
      {
        step: "04",
        title: "Scale",
        detail: "Budget allocation, ROAS optimization, and expansion.",
      },
    ],
    benefits: [
      "Lower CAC with smarter targeting",
      "Transparent ROAS reporting",
      "Creative that compounds learnings",
      "Scalable acquisition engines",
    ],
    related: ["seo-content", "marketing-automation", "creative-production"],
  },
  {
    slug: "social-media",
    title: "Social Media Marketing",
    shortTitle: "Social",
    excerpt:
      "Always-on content engines that grow communities and drive action.",
    description:
      "From content calendars to community management, we build social presence that feels alive—strategic, on-brand, and tuned for algorithm and audience alike.",
    icon: "Share2",
    capabilities: [
      "Content strategy & calendars",
      "Organic growth playbooks",
      "Community management",
      "Reels / Shorts systems",
      "Social listening & reporting",
      "Influencer collaborations",
    ],
    workflow: [
      {
        step: "01",
        title: "Map",
        detail: "Audience personas, platform priorities, content pillars.",
      },
      {
        step: "02",
        title: "Create",
        detail: "Batch production of posts, reels, carousels, and stories.",
      },
      {
        step: "03",
        title: "Engage",
        detail: "Community replies, UGC amplification, trend jacking.",
      },
      {
        step: "04",
        title: "Iterate",
        detail: "Weekly performance reviews and format experiments.",
      },
    ],
    benefits: [
      "Consistent brand voice online",
      "Higher engagement & share of voice",
      "Content that feeds paid performance",
      "Community that advocates for you",
    ],
    related: ["influencer-marketing", "creative-production", "brand-strategy"],
  },
  {
    slug: "seo-content",
    title: "SEO & Content Marketing",
    shortTitle: "SEO & Content",
    excerpt:
      "Organic visibility powered by search intent and editorial excellence.",
    description:
      "We combine technical SEO, topical authority, and conversion-focused content to capture demand and compound traffic over time.",
    icon: "Search",
    capabilities: [
      "Technical SEO audits",
      "Keyword & topic clusters",
      "On-page optimization",
      "Editorial content programs",
      "Link acquisition strategy",
      "Local & international SEO",
    ],
    workflow: [
      {
        step: "01",
        title: "Diagnose",
        detail: "Crawl health, rankings, and content gaps uncovered.",
      },
      {
        step: "02",
        title: "Plan",
        detail: "Topic map, content calendar, and technical roadmap.",
      },
      {
        step: "03",
        title: "Publish",
        detail: "High-intent pages and authority content shipped.",
      },
      {
        step: "04",
        title: "Compound",
        detail: "Refresh cycles, links, and SERP feature chasing.",
      },
    ],
    benefits: [
      "Sustainable inbound pipeline",
      "Lower long-term acquisition cost",
      "Authority in your category",
      "Content assets that convert",
    ],
    related: ["web-experience", "performance-marketing", "brand-strategy"],
  },
  {
    slug: "web-experience",
    title: "Web Design & Experience",
    shortTitle: "Web Experience",
    excerpt:
      "High-converting websites engineered for speed, story, and scale.",
    description:
      "We design and build digital experiences that look premium and perform under pressure—landing pages, marketing sites, and conversion funnels.",
    icon: "MonitorSmartphone",
    capabilities: [
      "UX research & wireframing",
      "UI design systems",
      "Next.js / modern web builds",
      "Landing page CRO",
      "CMS & content ops",
      "Analytics & event tracking",
    ],
    workflow: [
      {
        step: "01",
        title: "Research",
        detail: "User journeys, competitors, and conversion goals.",
      },
      {
        step: "02",
        title: "Design",
        detail: "High-fidelity UI with motion and interaction specs.",
      },
      {
        step: "03",
        title: "Build",
        detail: "Performant front-end with CMS and tracking wired.",
      },
      {
        step: "04",
        title: "Optimize",
        detail: "A/B tests, heatmaps, and continuous CRO.",
      },
    ],
    benefits: [
      "Faster load & better Core Web Vitals",
      "Clear narrative that converts visitors",
      "Scalable content publishing",
      "Measurable funnel improvements",
    ],
    related: ["brand-strategy", "performance-marketing", "seo-content"],
  },
  {
    slug: "creative-production",
    title: "Creative & Video Production",
    shortTitle: "Creative Studio",
    excerpt:
      "Scroll-stopping creatives and video that sell the story hard.",
    description:
      "Our in-house creative studio produces ads, films, motion graphics, and campaign assets designed to stop the scroll and drive response.",
    icon: "Clapperboard",
    capabilities: [
      "Ad creative systems",
      "Brand films & explainers",
      "Motion graphics & animation",
      "Product photography direction",
      "UGC-style production",
      "Campaign asset packs",
    ],
    workflow: [
      {
        step: "01",
        title: "Brief",
        detail: "Audience insight, offer, and creative hypotheses.",
      },
      {
        step: "02",
        title: "Concept",
        detail: "Hooks, scripts, storyboards, and styleframes.",
      },
      {
        step: "03",
        title: "Produce",
        detail: "Shoot, design, edit, grade, and sound design.",
      },
      {
        step: "04",
        title: "Adapt",
        detail: "Platform cuts, variants, and performance iterations.",
      },
    ],
    benefits: [
      "Higher CTR and watch-through rates",
      "On-brand creative at scale",
      "Faster testing cycles",
      "Assets reusable across channels",
    ],
    related: ["performance-marketing", "social-media", "influencer-marketing"],
  },
  {
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    shortTitle: "Influencers",
    excerpt:
      "Creator partnerships that feel authentic and deliver measurable lift.",
    description:
      "We source, brief, and manage creators who actually fit your brand—then track outcomes beyond vanity metrics.",
    icon: "Users",
    capabilities: [
      "Creator discovery & vetting",
      "Campaign strategy & briefs",
      "Negotiation & contracts",
      "Content approvals & QC",
      "Whitelisting / spark ads",
      "Performance & ROI tracking",
    ],
    workflow: [
      {
        step: "01",
        title: "Source",
        detail: "Fit-scored creators across niches and tiers.",
      },
      {
        step: "02",
        title: "Brief",
        detail: "Messaging guardrails with creative freedom.",
      },
      {
        step: "03",
        title: "Activate",
        detail: "Coordinated drops, seeding, and amplification.",
      },
      {
        step: "04",
        title: "Measure",
        detail: "Reach, engagement, and attributed conversions.",
      },
    ],
    benefits: [
      "Trusted third-party endorsement",
      "Content that fuels paid & organic",
      "Access to niche communities",
      "Clear ROI on creator spend",
    ],
    related: ["social-media", "performance-marketing", "creative-production"],
  },
  {
    slug: "marketing-automation",
    title: "Marketing Automation",
    shortTitle: "Automation",
    excerpt:
      "Lifecycle journeys that nurture leads and unlock retention revenue.",
    description:
      "We connect your stack—CRM, email, WhatsApp, ads—into automated journeys that qualify, convert, and retain customers.",
    icon: "Workflow",
    capabilities: [
      "CRM & CDP setup",
      "Email & WhatsApp journeys",
      "Lead scoring & routing",
      "Abandoned cart / win-back flows",
      "Personalization rules",
      "Revenue attribution models",
    ],
    workflow: [
      {
        step: "01",
        title: "Connect",
        detail: "Stack audit, data hygiene, and event taxonomy.",
      },
      {
        step: "02",
        title: "Design",
        detail: "Journey maps for each lifecycle stage.",
      },
      {
        step: "03",
        title: "Automate",
        detail: "Flows live with triggers, tests, and fallbacks.",
      },
      {
        step: "04",
        title: "Refine",
        detail: "Cohort analysis and continuous uplift testing.",
      },
    ],
    benefits: [
      "Higher lead-to-close rates",
      "Less manual follow-up work",
      "Personalized customer experiences",
      "Retention and LTV growth",
    ],
    related: ["performance-marketing", "seo-content", "web-experience"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getRelatedServices(slugs: string[]) {
  return services.filter((s) => slugs.includes(s.slug));
}
