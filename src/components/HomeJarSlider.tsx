"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";

const HOME_JARS = PRODUCTS.map((p, i) => ({
  ...p,
  homeImg: [
    "/assets/en-4/01-smeraldo-pistachio-pesto.webp",
    "/assets/en-4/02-sliced-orange-marmalade.webp",
    "/assets/en-4/03-agrumea-farm-sicilian-caponata.webp",
    "/assets/en-4/04-agrumea-farm-iblean-red-pesto.webp",
    "/assets/en-4/05-extra-strawberry-and-goji-berry-.webp",
    "/assets/en-4/06-agrumea-farm-crema-splamabile-al.webp",
    "/assets/en-4/07-gelsi-neri.webp",
    "/assets/en-4/08-agrumea-farm-sweet-and-sour-onio.webp",
    "/assets/en-4/09-mennullata-almond-spread.webp",
    "/assets/en-4/10-extra-pear-and-cinnamon-jam.webp",
  ][i],
  tiltDir: [0, 1, -1, 0, 1, -1, 0, 1, -1, 0][i],
}));

export default function HomeJarSlider() {
  const [scrollPos, setScrollPos] = useState(2); // Center on index 2 (Caponata) matching capture
  const stateRef = useRef({
    target: 2,
    current: 2,
    dragging: false,
    startX: 0,
    startTarget: 2,
    moved: false,
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 120);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const s = stateRef.current;
      const diff = s.target - s.current;
      if (Math.abs(diff) > 0.0005) {
        s.current += diff * 0.085;
        setScrollPos(s.current);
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

  const onPointerDown = (e: React.PointerEvent) => {
    stateRef.current.dragging = true;
    stateRef.current.startX = e.clientX;
    stateRef.current.startTarget = stateRef.current.target;
    stateRef.current.moved = false;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.startX;
    if (Math.abs(dx) > 6) stateRef.current.moved = true;
    stateRef.current.target = stateRef.current.startTarget - dx * 0.0035;
  };

  const onPointerUp = () => {
    stateRef.current.dragging = false;
  };

  const count = HOME_JARS.length;
  const vw = typeof window !== "undefined" ? window.innerWidth : 1512;
  const spacing = vw <= 480 ? 250 : 420;
  const circleRotation = -scrollPos * 18;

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
          transition: "opacity 1.1s cubic-bezier(0.19, 1, 0.22, 1), transform 1.1s cubic-bezier(0.19, 1, 0.22, 1)",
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

      {/* Part 10: Interactive Jar Track */}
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
              let rel = ((idx - scrollPos) % count + count) % count;
              if (rel > count / 2) rel -= count;

              const absRel = Math.abs(rel);
              const x = vw / 2 - 116.456 + rel * spacing;
              const yWave = Math.sin(idx * 2.1) * 19;
              const scale = Math.max(0.495, 1.323 - absRel * 0.28);
              const blur = Math.min(4, Math.max(0, (absRel - 0.1) * 1.45));
              const brightness = Math.max(0.7, 1.1 - absRel * 0.14);
              const rot = jar.tiltDir * 15.59;
              const zIndex = Math.round(100 - absRel * 10);

              return (
                <Link
                  key={jar.slug}
                  href={`/en/dispensa/${jar.slug}`}
                  className="jar-slider__item"
                  aria-label={jar.alt}
                  data-jar-slider-item=""
                  draggable={false}
                  onClick={(e) => {
                    if (stateRef.current.moved) {
                      e.preventDefault();
                    }
                  }}
                  style={{
                    transform: `translate3d(${x}px, ${yWave}px, 0px) rotate(${rot}deg) scale(${scale})`,
                    filter: `brightness(${brightness}) blur(${blur.toFixed(2)}px)`,
                    zIndex,
                    opacity: mounted ? 1 : 0,
                    transition: mounted ? "none" : "opacity 0.9s ease",
                  }}
                >
                  <img
                    className="jar-slider__item-img"
                    src={jar.homeImg}
                    alt={jar.alt}
                    width={355}
                    height={523}
                    draggable={false}
                  />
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
