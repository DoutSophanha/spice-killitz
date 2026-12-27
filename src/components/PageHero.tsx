"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitHeading from "./SplitHeading";

gsap.registerPlugin(ScrollTrigger);

interface PageHeroProps {
  title: string;
  subtitleLines: string[];
  imageSrc: string;
  imageAlt: string;
}

export default function PageHero({
  title,
  subtitleLines,
  imageSrc,
  imageAlt,
}: PageHeroProps) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const media = mediaRef.current;
    const parallax = parallaxRef.current;
    const img = imgRef.current;
    if (!media || !parallax || !img) return;

    const mm = gsap.matchMedia();

    mm.add("all", () => {
      gsap.fromTo(
        img,
        { scale: 1.18 },
        {
          scale: 1,
          duration: 1.5,
          ease: "power4.out",
        }
      );
    });

    mm.add("(min-width: 769px)", () => {
      gsap.fromTo(
        media,
        { clipPath: "inset(0px 40px round 15px)" },
        {
          clipPath: "inset(0px 0px round 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: media,
            start: "top 75%",
            end: "top 10%",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        parallax,
        { y: -123.8 },
        {
          y: 123.8,
          ease: "none",
          scrollTrigger: {
            trigger: media,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    mm.add("(max-width: 768px)", () => {
      gsap.fromTo(
        media,
        { clipPath: "inset(0px 16px round 12px)" },
        {
          clipPath: "inset(0px 0px round 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: media,
            start: "top 85%",
            end: "top 20%",
            scrub: true,
          },
        }
      );

      gsap.fromTo(
        parallax,
        { y: -48 },
        {
          y: 48,
          ease: "none",
          scrollTrigger: {
            trigger: media,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="page-hero">
      <div className="page-hero__top">
        <div className="page-hero__grid">
          <SplitHeading
            as="h1"
            lines={[title]}
            className="page-hero__title"
            immediate
          />
        </div>
      </div>

      <div ref={mediaRef} className="page-hero__media">
        <div ref={parallaxRef} className="page-hero__parallax">
          <img
            ref={imgRef}
            className="page-hero__img"
            src={imageSrc}
            alt={imageAlt}
            width={1512}
            height={1238}
          />
        </div>
        <div className="page-hero__scrim" />
        <div className="page-hero__overlay">
          <div className="page-hero__grid" style={{ width: "100%" }}>
            <SplitHeading
              as="h2"
              lines={subtitleLines}
              className="page-hero__subtitle"
              ariaLabel={subtitleLines.join(" ")}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
