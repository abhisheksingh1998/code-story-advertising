"use client";

import { useEffect, useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  className?: string;
  intensity?: "subtle" | "medium";
};

export default function DecorativeBackdrop({
  className,
  intensity = "medium",
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const uid = useId().replace(/:/g, "");
  const orbOpacity = intensity === "subtle" ? 0.28 : 0.42;
  const lineOpacity = intensity === "subtle" ? 0.12 : 0.18;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const slow = root.querySelectorAll("[data-parallax='slow']");
      const mid = root.querySelectorAll("[data-parallax='mid']");
      const fast = root.querySelectorAll("[data-parallax='fast']");
      const spin = root.querySelectorAll("[data-parallax='spin']");

      gsap.to(slow, {
        yPercent: -18,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.to(mid, {
        yPercent: -32,
        xPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.9,
        },
      });

      gsap.to(fast, {
        yPercent: -48,
        xPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      gsap.to(spin, {
        rotate: 28,
        yPercent: -22,
        ease: "none",
        scrollTrigger: {
          trigger: root,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 z-0 overflow-hidden",
        className
      )}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`orb-a-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#e11d2e" stopOpacity={orbOpacity} />
            <stop offset="55%" stopColor="#b01020" stopOpacity={orbOpacity * 0.35} />
            <stop offset="100%" stopColor="#b01020" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`orb-b-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#6e0a14" stopOpacity={orbOpacity * 0.9} />
            <stop offset="100%" stopColor="#6e0a14" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`stroke-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e11d2e" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.08" />
          </linearGradient>
          <pattern
            id={`grid-${uid}`}
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M64 0H0V64"
              stroke="#ffffff"
              strokeOpacity={lineOpacity}
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id={`grid-fade-${uid}`} cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="white" stopOpacity="0.9" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id={`grid-mask-${uid}`}>
            <rect width="1440" height="900" fill={`url(#grid-fade-${uid})`} />
          </mask>
        </defs>

        {/* Soft grid field */}
        <g data-parallax="slow" opacity="0.7">
          <rect
            width="1440"
            height="900"
            fill={`url(#grid-${uid})`}
            mask={`url(#grid-mask-${uid})`}
          />
        </g>

        {/* Glow orbs */}
        <g data-parallax="mid" className="deco-float-a">
          <circle cx="1180" cy="180" r="220" fill={`url(#orb-a-${uid})`} />
        </g>
        <g data-parallax="fast" className="deco-float-b">
          <circle cx="220" cy="680" r="260" fill={`url(#orb-b-${uid})`} />
        </g>
        <g data-parallax="slow">
          <circle
            cx="720"
            cy="120"
            r="90"
            fill={`url(#orb-a-${uid})`}
            opacity="0.55"
          />
        </g>

        {/* Abstract geometric frames */}
        <g data-parallax="spin" className="deco-spin origin-center">
          <rect
            x="980"
            y="420"
            width="180"
            height="180"
            stroke={`url(#stroke-${uid})`}
            strokeWidth="1.25"
            transform="rotate(18 1070 510)"
          />
          <rect
            x="1010"
            y="450"
            width="120"
            height="120"
            stroke="#e11d2e"
            strokeOpacity="0.35"
            strokeWidth="1"
            transform="rotate(18 1070 510)"
          />
        </g>

        <g data-parallax="mid">
          <path
            d="M120 140 L220 140 L170 230 Z"
            stroke={`url(#stroke-${uid})`}
            strokeWidth="1.25"
            fill="none"
          />
          <circle cx="170" cy="175" r="3" fill="#e11d2e" fillOpacity="0.7" />
        </g>

        <g data-parallax="fast">
          <path
            d="M80 360 H320"
            stroke="#ffffff"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <path
            d="M80 380 H250"
            stroke="#e11d2e"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <circle cx="320" cy="360" r="4" fill="#e11d2e" fillOpacity="0.55" />
        </g>

        <g data-parallax="slow">
          <path
            d="M1080 720 C1180 640, 1320 700, 1380 620"
            stroke={`url(#stroke-${uid})`}
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="1380" cy="620" r="5" fill="#e11d2e" fillOpacity="0.5" />
        </g>

        {/* Floating dashes / particles */}
        <g data-parallax="fast" className="deco-float-a">
          <circle cx="540" cy="240" r="2.5" fill="#e11d2e" fillOpacity="0.65" />
          <circle cx="860" cy="560" r="2" fill="#ffffff" fillOpacity="0.35" />
          <circle cx="430" cy="720" r="2" fill="#e11d2e" fillOpacity="0.4" />
        </g>
      </svg>
    </div>
  );
}
