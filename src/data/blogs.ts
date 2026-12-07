export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  cover: string;
  content: string[];
};

export const blogs: BlogPost[] = [
  {
    slug: "performance-creative-2026",
    title: "Why Performance Creative Will Decide Winners in 2026",
    excerpt:
      "Media buying alone is commoditized. The brands winning auctions are winning with creative systems—not one-off ads.",
    category: "Growth",
    date: "2026-02-12",
    readTime: "6 min",
    author: "Rohan Kapoor",
    cover: "/blog/performance-creative.jpg",
    content: [
      "Paid media efficiency is collapsing for brands that treat creative as an afterthought. Platforms reward relevance, and relevance is creative.",
      "At Code Story, we run creative as a system: hypothesis libraries, modular assets, rapid testing loops, and clear kill/scale rules. The result is compounding learning instead of random acts of advertising.",
      "Start with one promise, five hooks, and three formats. Ship weekly. Let data retire weak variants ruthlessly. That discipline separates campaigns that plateau from engines that scale.",
      "If your creative process still looks like a quarterly brand film and a handful of statics, 2026 will feel expensive. Build the system now.",
    ],
  },
  {
    slug: "brand-story-that-converts",
    title: "Building a Brand Story That Actually Converts",
    excerpt:
      "Storytelling without a conversion path is entertainment. Here’s how we bind narrative to funnel outcomes.",
    category: "Brand",
    date: "2026-01-28",
    readTime: "5 min",
    author: "Ishita Rao",
    cover: "/blog/brand-story.jpg",
    content: [
      "A beautiful brand film that doesn’t move pipeline is a cost center. Conversion-focused storytelling maps every narrative beat to a decision the audience needs to make.",
      "We structure brand stories around tension, proof, and invitation. Tension creates attention. Proof creates trust. Invitation creates action.",
      "Apply this across the site hero, social series, and paid hooks. Consistency of story reduces cognitive load—and higher clarity almost always lifts conversion.",
      "Your brand story is not a paragraph in a deck. It is a system of messages that show up every time someone encounters you.",
    ],
  },
  {
    slug: "seo-content-clusters",
    title: "Content Clusters That Earn Rankings and Revenue",
    excerpt:
      "Random blog posts don’t build authority. Topic clusters do—and they feed every channel downstream.",
    category: "SEO",
    date: "2025-12-18",
    readTime: "7 min",
    author: "Meera Shah",
    cover: "/blog/seo-clusters.jpg",
    content: [
      "Search engines reward depth and usefulness. Clusters let you own a topic instead of chasing isolated keywords.",
      "We map commercial intent first, then supporting educational content that earns links and nurtures consideration. Every cluster page has a job: rank, educate, or convert.",
      "Pair clusters with technical hygiene—speed, internal links, schema—and you create an organic engine that reduces paid dependency over time.",
      "The goal isn’t more content. It’s the right content architecture for the demand that already exists.",
    ],
  },
  {
    slug: "whatsapp-lifecycle-marketing",
    title: "WhatsApp Lifecycle Marketing for Indian Brands",
    excerpt:
      "Email isn’t dead—but in India, WhatsApp often closes the loop faster. Here’s a practical lifecycle playbook.",
    category: "Automation",
    date: "2025-11-05",
    readTime: "5 min",
    author: "Aarav Mehta",
    cover: "/blog/whatsapp-lifecycle.jpg",
    content: [
      "WhatsApp sits closer to daily behavior than most owned channels. Used well, it accelerates lead response, recovery, and retention.",
      "We design consent-first journeys: instant lead acknowledgment, qualification bots, abandoned checkout nudges, and post-purchase care—always with an easy opt-out.",
      "Connect WhatsApp events to your CRM and ads audiences so conversations become measurable growth, not a black box inbox.",
      "Speed-to-lead still wins deals. Automate the first touch, then escalate humans where judgment matters.",
    ],
  },
];

export function getBlog(slug: string) {
  return blogs.find((b) => b.slug === slug);
}
