"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function PageTransition() {
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const curtain = curtainRef.current;
    const bar = barRef.current;
    if (!curtain || !bar) return;

    const tl = gsap.timeline();
    tl.fromTo(
      curtain,
      { top: "0%" },
      { top: "-100%", duration: 0.65, ease: "power3.inOut" }
    ).set(curtain, { top: "100%" });

    gsap.fromTo(
      bar,
      { left: "-100vw", opacity: 1 },
      { left: "0vw", opacity: 0, duration: 0.65, ease: "power2.out" }
    );

    return () => {
      tl.kill();
    };
  }, [pathname]);

  return (
    <div className="site-app-overlay" aria-hidden="true">
      <div className="page-transition">
        <div ref={curtainRef} className="page-transition__curtain" />
        <div ref={barRef} className="page-transition__bar" />
      </div>
    </div>
  );
}
