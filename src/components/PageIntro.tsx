"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface PageIntroProps {
  children: React.ReactNode;
  allergens?: React.ReactNode;
  variant?: "default" | "product" | "about-2";
}

export default function PageIntro({
  children,
  allergens,
  variant = "default",
}: PageIntroProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const el = sectionRef.current;
    if (!el) return;

    const targets = el.querySelectorAll(".page-intro__body p, .page-intro__allergens p");
    if (!targets.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  const modClass =
    variant === "product"
      ? "page-intro--product"
      : variant === "about-2"
      ? "page-intro--about-2"
      : "";

  return (
    <section ref={sectionRef} className={`page-intro ${modClass}`}>
      <div className="page-intro__container">
        <div className="page-intro__grid">
          <div className="page-intro__inner">
            <span className="page-intro__diamond" aria-hidden="true" />
            <div className="page-intro__body">{children}</div>
            {allergens ? (
              <div className="page-intro__allergens">{allergens}</div>
            ) : null}
            <span className="page-intro__diamond" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
