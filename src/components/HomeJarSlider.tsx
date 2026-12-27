"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";

const HOME_JARS = PRODUCTS.map((p, i) => ({
  ...p,
  tiltDir: [0, 1, -1, 0, 1, -1, 0, 1, -1, 0][i],
  yRest: [-19.85, 16.1, -8.99, 21.35, -17.98, 10.86, -14.23, 19.85, -19.85, 16.1][i],
}));

export default function HomeJarSlider() {
  const [scrollPos, setScrollPos] = useState(2); // Center on index 2 (Sinfonia Barocca Caponata) matching capture
  const [vw, setVw] = useState(1512);
  const [mounted, setMounted] = useState(false);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [idleAngle, setIdleAngle] = useState(0);

  const stateRef = useRef({
    target: 2,
    current: 2,
    dragging: false,
    startX: 0,
    lastX: 0,
    velocity: 0,
    startTarget: 2,
    moved: false,
    idleAngle: 0,
  });

  useEffect(() => {
    const updateVw = () => setVw(window.innerWidth);
    updateVw();
    window.addEventListener("resize", updateVw);
    const reveal = () => setMounted(true);
    if ((window as unknown as { __agrumeaLoaded?: boolean }).__agrumeaLoaded) {
      const quick = setTimeout(reveal, 60);
      return () => {
        clearTimeout(quick);
        window.removeEventListener("resize", updateVw);
      };
    }
    window.addEventListener("agrumea:loader-done", reveal);
    const fallback = setTimeout(reveal, 1350);
    return () => {
      clearTimeout(fallback);
      window.removeEventListener("agrumea:loader-done", reveal);
      window.removeEventListener("resize", updateVw);
    };
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const s = stateRef.current;
      const diff = s.target - s.current;
      if (Math.abs(diff) > 0.0004) {
        s.current += diff * 0.085;
        setScrollPos(s.current);
      }

      if (!prefersReduced) {
        s.idleAngle += dt * 4.5;
        setIdleAngle(s.idleAngle);
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      stateRef.current.target += delta * 0.0022;
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        stateRef.current.target += 1;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        stateRef.current.target -= 1;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    stateRef.current.dragging = true;
    stateRef.current.startX = e.clientX;
    stateRef.current.lastX = e.clientX;
    stateRef.current.velocity = 0;
    stateRef.current.startTarget = stateRef.current.target;
    stateRef.current.moved = false;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture unavailable
    }
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.startX;
    const stepDx = e.clientX - stateRef.current.lastX;
    stateRef.current.lastX = e.clientX;
    stateRef.current.velocity = stepDx;
    if (Math.abs(dx) > 6) stateRef.current.moved = true;
    const dragFactor = vw <= 480 ? 0.0052 : 0.0032;
    stateRef.current.target = stateRef.current.startTarget - dx * dragFactor;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stateRef.current.dragging && Math.abs(stateRef.current.velocity) > 3) {
      const flick = Math.max(-1.6, Math.min(1.6, -stateRef.current.velocity * 0.028));
      stateRef.current.target += flick;
    }
    stateRef.current.dragging = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // ignore
    }
  };

  const count = HOME_JARS.length;
  const isMobile = vw <= 480;
  const isTablet = vw > 480 && vw <= 1024;
  const jarW = isMobile ? 168 : isTablet ? 202 : 232.912;
  const jarH = (jarW * 1013) / 630;
  const spacing = isMobile
    ? Math.max(195, vw * 0.54)
    : isTablet
      ? Math.max(290, vw * 0.35)
      : Math.max(350, vw * 0.295);
  const maxCenterScale = isMobile ? 1.14 : isTablet ? 1.24 : 1.323;
  const circleRotation = -scrollPos * 18 - idleAngle;

  return (
    <section className="jar-slider">
      {/* Part 8: Shape layer + rotating circular text */}
      <div
        className="jar-slider__shape-layer"
        style={{
          opacity: mounted ? 1 : 0,
          transform: mounted
            ? "translate(-50%, 0px)"
            : "translate(-50%, 24px)",
          transition:
            "opacity 1.1s cubic-bezier(0.19, 1, 0.22, 1), transform 1.1s cubic-bezier(0.19, 1, 0.22, 1)",
        }}
      >
        <img
          className="jar-slider__arch"
          src="/assets/en-2/01-back-slider-home.svg"
          alt=""
          width={1161}
          height={496}
        />
        <div
          className="jar-slider__circle-wrap"
          style={{
            transform: `translate(-50%, 0px) rotate(${circleRotation}deg)`,
          }}
        >
          <img
            className="jar-slider__circle-img"
            src="/assets/en-2/02-circle-text-en.svg"
            alt=""
            width={968}
            height={968}
          />
        </div>
      </div>

      {/* Part 10: Interactive Jar Track with full 3D-curved packaging labels */}
      <div
        className="jar-slider__wrapper"
        data-jar-slider-wrap=""
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="jar-slider__tilt">
          <div className="jar-slider__track" data-jar-slider-track="">
            {HOME_JARS.map((jar, idx) => {
              let rel = (((idx - scrollPos) % count) + count) % count;
              if (rel > count / 2) rel -= count;

              const absRel = Math.abs(rel);
              const isHovered = hoveredSlug === jar.slug;
              const x = vw / 2 - jarW / 2 + rel * spacing;
              const yWave = isMobile ? jar.yRest * 0.55 : jar.yRest;
              const baseScale = Math.max(0.495, maxCenterScale - absRel * 0.27);
              const blur = isHovered
                ? 0
                : Math.min(4, Math.max(0, (absRel - 0.08) * 1.4));
              const brightness = isHovered
                ? 1.08
                : Math.max(0.7, 1.1 - absRel * 0.13);
              const rot = jar.tiltDir * (isMobile ? 11.5 : 15.59);
              const zIndex = isHovered ? 120 : Math.round(100 - absRel * 10);

              return (
                <Link
                  key={jar.slug}
                  href={`/en/dispensa/${jar.slug}`}
                  className={`jar-slider__item ${isHovered ? "is-hovered" : ""}`}
                  aria-label={jar.alt}
                  data-jar-slider-item=""
                  draggable={false}
                  onMouseEnter={() => setHoveredSlug(jar.slug)}
                  onMouseLeave={() => setHoveredSlug(null)}
                  onFocus={() => setHoveredSlug(jar.slug)}
                  onBlur={() => setHoveredSlug(null)}
                  onClick={(e) => {
                    if (stateRef.current.moved) {
                      e.preventDefault();
                    }
                  }}
                  style={{
                    width: `${jarW}px`,
                    height: `${jarH}px`,
                    marginTop: `${-jarH / 2}px`,
                    transform: `translate3d(${x}px, ${yWave}px, 0px) rotate(${rot}deg) scale(${baseScale})`,
                    filter: `brightness(${brightness.toFixed(3)}) blur(${blur.toFixed(2)}px)`,
                    zIndex,
                    opacity: mounted ? 1 : 0,
                  }}
                >
                  <span className="jar-slider__item-inner">
                    {/* Base glass jar photograph */}
                    <img
                      className="jar-slider__item-img"
                      src={jar.homeImg}
                      alt={jar.alt}
                      width={355}
                      height={523}
                      draggable={false}
                    />
                    {/* Exact 3D-wrapped cylindrical Agrumea Farm packaging label */}
                    <img
                      className="jar-slider__item-label"
                      src={jar.homeLabelImg}
                      alt=""
                      aria-hidden="true"
                      width={355}
                      height={523}
                      draggable={false}
                    />
                    {/* Subtle cylindrical glass sheen for realistic lighting depth */}
                    <span
                      className="jar-slider__item-sheen"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="jar-slider__item-badge" aria-hidden="true">
                    <span className="jar-slider__item-badge-dot" />
                    <span>{jar.name}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Part 9: Scroll to discover */}
      <div className="jar-slider__overlay">
        <p
          className="jar-slider__hint"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted ? "translate(0px, 0px)" : "translate(0px, 28px)",
          }}
        >
          Scroll to discover
        </p>
      </div>
    </section>
  );
}
