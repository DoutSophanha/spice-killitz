"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function PageTransition() {
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const isFirst = useRef(true);
  const [initialDone, setInitialDone] = useState(false);

  // Initial site-wide preloader screen (t = 0)
  useEffect(() => {
    const curtain = curtainRef.current;
    const bar = barRef.current;
    const brand = brandRef.current;
    if (!curtain || !bar || !brand) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      gsap.set(curtain, { top: "100%" });
      gsap.set(bar, { opacity: 0, left: "-100vw" });
      setInitialDone(true);
      (window as unknown as { __agrumeaLoaded?: boolean }).__agrumeaLoaded = true;
      window.dispatchEvent(new CustomEvent("agrumea:loader-done"));
      return;
    }

    document.body.style.overflow = "hidden";

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        gsap.set(curtain, { top: "100%" });
        setInitialDone(true);
      },
    });

    // Curtain starts covering full screen at top: 0%
    tl.set(curtain, { top: "0%" })
      .set(bar, { left: "-100vw", opacity: 1 })
      .fromTo(
        brand,
        { opacity: 0, y: 22, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.55,
          ease: "power3.out",
        },
        0.05
      )
      // Thin #fdf3eb progress bar glides across bottom edge
      .to(
        bar,
        {
          left: "0vw",
          duration: 0.95,
          ease: "power2.inOut",
        },
        0.08
      )
      // Brand mark lifts softly out as loading finishes
      .to(
        brand,
        {
          opacity: 0,
          y: -26,
          duration: 0.4,
          ease: "power2.in",
        },
        0.92
      )
      // Curtain sweeps upward to reveal the page
      .to(
        curtain,
        {
          top: "-100%",
          duration: 0.85,
          ease: "power4.inOut",
          onStart: () => {
            (window as unknown as { __agrumeaLoaded?: boolean }).__agrumeaLoaded = true;
            window.dispatchEvent(new CustomEvent("agrumea:loader-done"));
          },
        },
        1.05
      )
      .to(
        bar,
        {
          opacity: 0,
          duration: 0.3,
          ease: "power1.out",
        },
        1.15
      );

    return () => {
      document.body.style.overflow = "";
      tl.kill();
    };
  }, []);

  // Subsequent route-to-route curtain sweep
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
      { top: "-100%", duration: 0.72, ease: "power4.inOut" }
    ).set(curtain, { top: "100%" });

    gsap.fromTo(
      bar,
      { left: "-100vw", opacity: 1 },
      { left: "0vw", opacity: 0, duration: 0.72, ease: "power2.out" }
    );

    return () => {
      tl.kill();
    };
  }, [pathname]);

  return (
    <div className="site-app-overlay" aria-hidden="true">
      <div className="page-transition">
        <div
          ref={curtainRef}
          className={`page-transition__curtain ${
            !initialDone ? "page-transition__curtain--loading" : ""
          }`}
        >
          {!initialDone && (
            <div ref={brandRef} className="page-transition__brand">
              <img
                src="/assets/shared-4/02-logo.svg"
                alt=""
                width={84}
                height={88}
                className="page-transition__symbol"
              />
              <img
                src="/assets/shared-4/01-logotipo.svg"
                alt=""
                width={260}
                height={86}
                className="page-transition__logotipo"
              />
              <p className="page-transition__tagline">Sicily — Since 1968</p>
            </div>
          )}
        </div>
        <div ref={barRef} className="page-transition__bar" />
      </div>
    </div>
  );
}
