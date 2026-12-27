"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";

const HOME_JARS = PRODUCTS.map((p, i) => ({
  ...p,
  tiltDir: [0, 1, -1, 0, 1, -1, 0, 1, -1, 0][i],
  yRest: [
    -19.846,
    16.108,
    -8.99,
    21.341,
    -17.975,
    10.863,
    -14.229,
    19.851,
    -19.847,
    16.106,
  ][i],
}));

export default function HomeJarSlider() {
  const [scrollPos, setScrollPos] = useState(2); // Center on index 2 (Caponata) matching capture
  const [vw, setVw] = useState(1512);
  const [mounted, setMounted] = useState(false);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [idleAngle, setIdleAngle] = useState(0);

  const stateRef = useRef({
    target: 2,
    current: 2,
    dragging: false,
    hovered: false,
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

      // Subtle continuous marquee drift (pauses gently while dragging or hovering a jar)
      if (!prefersReduced && !s.dragging && !s.hovered) {
        s.target += dt * 0.055;
      }

      const diff = s.target - s.current;
      if (Math.abs(diff) > 0.00015) {
        s.current += diff * 0.075;
        setScrollPos(s.current);
      }

      if (!prefersReduced) {
        s.idleAngle += dt * (s.hovered ? 1.5 : 4.2);
        setIdleAngle(s.idleAngle);
      }

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta =
        Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      stateRef.current.target += delta * 0.002;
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
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.startX;
    const stepDx = e.clientX - stateRef.current.lastX;
    stateRef.current.lastX = e.clientX;
    stateRef.current.velocity = stepDx;
    if (!stateRef.current.moved && Math.abs(dx) > 6) {
      stateRef.current.moved = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
    if (stateRef.current.moved) {
      const dragFactor = vw <= 480 ? 0.0052 : 0.003;
      stateRef.current.target = stateRef.current.startTarget - dx * dragFactor;
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (stateRef.current.dragging && Math.abs(stateRef.current.velocity) > 3) {
      const flick = Math.max(
        -1.5,
        Math.min(1.5, -stateRef.current.velocity * 0.025)
      );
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

  const handleJarEnter = (slug: string) => {
    stateRef.current.hovered = true;
    setHoveredSlug(slug);
  };

  const handleJarLeave = () => {
    stateRef.current.hovered = false;
    setHoveredSlug(null);
  };

  const count = HOME_JARS.length;
  const isMobile = vw <= 480;
  const isTablet = vw > 480 && vw <= 1024;
  const jarW = isMobile ? 168 : isTablet ? 202 : 232.912;
  const jarH = (jarW * 1013) / 630;
  const baseStep = isMobile
    ? Math.max(195, vw * 0.52)
    : isTablet
      ? Math.max(270, vw * 0.33)
      : Math.max(330, vw * 0.235);
  const centerSpread = isMobile ? 28 : isTablet ? 64 : 112;
  const maxCenterScale = isMobile ? 1.14 : isTablet ? 1.24 : 1.3231;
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

      {/* Part 10: Interactive Jar Marquee Track */}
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

              // Nonlinear spacing: wider around the scaled center jars, compact on outer wings
              const spreadPush = Math.tanh(rel * 1.05) * centerSpread;
              const x = vw / 2 - jarW / 2 + rel * baseStep + spreadPush;
              const yWave = isMobile ? jar.yRest * 0.55 : jar.yRest;

              // Exact depth-of-field bell curve matching live Agrumea measurements
              const focusCurve = Math.exp(-(absRel * absRel) / 1.55);
              const baseScale = 0.495 + (maxCenterScale - 0.495) * focusCurve;
              const baseBlur = Math.min(4, Math.max(0, (1 - focusCurve) * 4.2));
              const baseBrightness = 0.7 + 0.397 * focusCurve;

              const blur = isHovered ? baseBlur * 0.25 : baseBlur;
              const brightness = isHovered
                ? Math.min(1.11, baseBrightness + 0.04)
                : baseBrightness;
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
                  onMouseEnter={() => handleJarEnter(jar.slug)}
                  onMouseLeave={handleJarLeave}
                  onFocus={() => handleJarEnter(jar.slug)}
                  onBlur={handleJarLeave}
                  onClick={(e) => {
                    if (stateRef.current.moved) {
                      e.preventDefault();
                    }
                  }}
                  style={{
                    width: `${jarW}px`,
                    height: `${jarH}px`,
                    marginTop: `${-jarH / 2}px`,
                    transform: `translate3d(${x}px, ${yWave}px, 0px) rotate(${rot}deg) scale(${baseScale.toFixed(4)})`,
                    filter: `brightness(${brightness.toFixed(3)}) blur(${blur.toFixed(2)}px)`,
                    zIndex,
                    opacity: mounted ? 1 : 0,
                  }}
                >
                  <span className="jar-slider__item-inner">
                    <img
                      className="jar-slider__item-img"
                      src={jar.homeImg}
                      alt={jar.alt}
                      width={355}
                      height={523}
                      draggable={false}
                    />
                    <img
                      className="jar-slider__item-label"
                      src={jar.homeLabelImg}
                      alt=""
                      aria-hidden="true"
                      width={355}
                      height={523}
                      draggable={false}
                    />
                    <span
                      className="jar-slider__item-sheen"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Part 9: Scroll to discover */}
      <div className="jar-slider__overlay">
        <Link
          href="/en/dispensa"
          className="jar-slider__hint"
          style={{
            opacity: mounted ? 1 : 0,
            transform: mounted
              ? "translate(-50%, 0px)"
              : "translate(-50%, 28px)",
          }}
        >
          Scroll to discover
        </Link>
      </div>
    </section>
  );
}
