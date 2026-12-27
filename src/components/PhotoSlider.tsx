"use client";

import { useEffect, useRef, useState } from "react";

const SLIDE_IMAGES = [
  "/assets/shared-5/01-aj06evbrv8-qf4yp-frame86-result.webp",
  "/assets/shared-5/02-aj06evbrv8-qf4yq-frame87-result.webp",
  "/assets/shared-5/03-gjcs5efipn-hxgmj-piantaagrumi-re.webp",
  "/assets/shared-5/01-aj06evbrv8-qf4yp-frame86-result.webp",
  "/assets/shared-5/02-aj06evbrv8-qf4yq-frame87-result.webp",
  "/assets/shared-5/03-gjcs5efipn-hxgmj-piantaagrumi-re.webp",
];

export default function PhotoSlider() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);
  const [vw, setVw] = useState(1512);
  const dragState = useRef({
    dragging: false,
    startX: 0,
    startOffset: 0,
    target: 0,
    current: 0,
  });

  useEffect(() => {
    const updateVw = () => setVw(window.innerWidth);
    updateVw();
    window.addEventListener("resize", updateVw);
    return () => window.removeEventListener("resize", updateVw);
  }, []);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const ds = dragState.current;
      const diff = ds.target - ds.current;
      if (Math.abs(diff) > 0.05) {
        ds.current += diff * 0.12;
        setOffset(ds.current);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const handlePointerDown = (e: React.PointerEvent) => {
    const ds = dragState.current;
    ds.dragging = true;
    ds.startX = e.clientX;
    ds.startOffset = ds.target;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const ds = dragState.current;
    if (!ds.dragging) return;
    const dx = e.clientX - ds.startX;
    ds.target = ds.startOffset + dx;
  };

  const handlePointerUp = () => {
    dragState.current.dragging = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const step = 962;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      dragState.current.target -= step;
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      dragState.current.target += step;
    }
  };

  const slideW = vw <= 480 ? vw * 0.82 : vw * 0.61;
  const gap = 40;
  const step = slideW + gap;
  const total = step * SLIDE_IMAGES.length;
  const centerOffset = (vw - slideW) / 2;

  return (
    <section className="photo-slider is-ready">
      <span className="sr-only">
        Use the left and right arrow keys to browse the photos.
      </span>
      <div
        ref={viewportRef}
        className="photo-slider__viewport"
        aria-label="Photo gallery"
        role="group"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        {SLIDE_IMAGES.map((src, idx) => {
          let x = ((idx * step + offset) % total + total) % total;
          if (x > total - step * 2) {
            x -= total;
          }
          const finalX = x + centerOffset;
          const distFromCenter = (finalX + slideW / 2 - vw / 2) / vw;
          const parallaxShift = Math.max(-1, Math.min(1, distFromCenter)) * 147.5;

          return (
            <figure
              key={idx}
              className="photo-slider__slide"
              style={{
                transform: `translate3d(${finalX}px, 0px, 0px)`,
              }}
            >
              <img
                className="photo-slider__img"
                src={src}
                alt=""
                width={1217}
                height={661}
                draggable={false}
                style={{
                  transform: `translate3d(calc(-50% - ${parallaxShift}px), 0px, 0px)`,
                }}
              />
            </figure>
          );
        })}
      </div>
    </section>
  );
}
