"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SplitHeadingProps {
  as?: "h1" | "h2" | "h3";
  lines: string[];
  className?: string;
  ariaLabel?: string;
  immediate?: boolean;
  delay?: number;
}

export default function SplitHeading({
  as = "h2",
  lines,
  className = "",
  ariaLabel,
  immediate = false,
  delay = 0,
}: SplitHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const chars = el.querySelectorAll(".split-char-inner");
    if (!chars.length) return;

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          chars,
          { yPercent: 120 },
          {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.025,
            delay,
            ease: "power3.out",
          }
        );
      } else {
        gsap.fromTo(
          chars,
          { yPercent: 120 },
          {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.02,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [immediate, delay]);

  const Tag = as;

  return (
    <Tag ref={ref} className={className} aria-label={ariaLabel || lines.join(" ")}>
      {lines.map((line, lineIdx) => (
        <React.Fragment key={lineIdx}>
          {lineIdx > 0 && <br />}
          {line.split(" ").map((word, wordIdx, arr) => (
            <React.Fragment key={wordIdx}>
              <span className="split-word">
                {word.split("").map((ch, chIdx) => (
                  <span key={chIdx} className="split-char-mask">
                    <span className="split-char-inner" style={{ display: "inline-block" }}>
                      {ch}
                    </span>
                  </span>
                ))}
              </span>
              {wordIdx < arr.length - 1 ? " " : null}
            </React.Fragment>
          ))}
        </React.Fragment>
      ))}
    </Tag>
  );
}
