"use client";

import { useEffect, useRef } from "react";

interface WordRevealProps {
  text: string;
  className?: string;
  highlightWords?: string[];
  highlightClass?: string;
  tag?: "h1" | "h2" | "h3" | "h4" | "p";
}

export default function WordReveal({
  text,
  className = "",
  highlightWords = [],
  highlightClass = "text-[#C2410C] dark:text-[#EA580C]",
  tag = "h2",
}: WordRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    let ctx: { revert: () => void } | undefined;

    Promise.all([
      import("gsap"),
      import("gsap/ScrollTrigger"),
    ]).then(([{ default: gsap }, { ScrollTrigger }]) => {
      gsap.registerPlugin(ScrollTrigger);

      const words = containerRef.current?.querySelectorAll(".reveal-word");
      if (!words || !words.length) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          words,
          {
            opacity: 0.18,
            y: 12,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.04,
            ease: "power3.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 86%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }, containerRef);
    });

    return () => {
      if (ctx) ctx.revert();
    };
  }, []);

  const words = text.split(" ");
  const Tag = tag;

  return (
    <div ref={containerRef} className="overflow-visible">
      <Tag className={className}>
        {words.map((word, index) => {
          const isHighlight = highlightWords.some((hw) =>
            word.toLowerCase().includes(hw.toLowerCase())
          );
          return (
            <span
              key={index}
              className={`reveal-word inline-block mr-[0.26em] ${
                isHighlight ? highlightClass : ""
              }`}
            >
              {word}
            </span>
          );
        })}
      </Tag>
    </div>
  );
}
