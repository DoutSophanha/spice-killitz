"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { ProductItem } from "@/data/products";
import SplitHeading from "@/components/SplitHeading";
import PageIntro from "@/components/PageIntro";
import PhotoSlider from "@/components/PhotoSlider";
import OtherProducts from "@/components/OtherProducts";
import SiteFooter from "@/components/SiteFooter";

gsap.registerPlugin(ScrollTrigger);

interface ProductDetailClientProps {
  product: ProductItem;
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const heroRef = useRef<HTMLElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const metaBarRef = useRef<HTMLDivElement>(null);
  const jarRef = useRef<HTMLDivElement>(null);
  const [sheenX, setSheenX] = useState(28);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const hero = heroRef.current;
    if (!hero) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
      if (jarRef.current) {
        gsap.fromTo(
          jarRef.current,
          { xPercent: -50, y: 0, rotation: 0, scale: 1.25 },
          {
            xPercent: -50,
            y: -178.56,
            rotation: 20,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (titleWrapRef.current) {
        gsap.fromTo(
          titleWrapRef.current,
          { y: 0 },
          {
            y: 364.21,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (metaBarRef.current) {
        gsap.fromTo(
          metaBarRef.current,
          { y: 0 },
          {
            y: 328.44,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    mm.add("(max-width: 1024px)", () => {
      if (jarRef.current) {
        gsap.fromTo(
          jarRef.current,
          { xPercent: -50, y: 0, rotation: 0, scale: 1.08 },
          {
            xPercent: -50,
            y: -90,
            rotation: 12,
            scale: 0.94,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (titleWrapRef.current) {
        gsap.fromTo(
          titleWrapRef.current,
          { y: 0 },
          {
            y: 120,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (metaBarRef.current) {
        gsap.fromTo(
          metaBarRef.current,
          { y: 0 },
          {
            y: 96,
            ease: "none",
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = (e.clientX - rect.left) / rect.width;
    setSheenX(18 + ratio * 34);
  };

  return (
    <div className="product-detail">
      {/* Product Hero */}
      <section
        ref={heroRef}
        className="product-hero"
        onPointerMove={handleHeroPointerMove}
      >
        <div className="product-hero__stage">
          <div ref={titleWrapRef} className="product-hero__title-wrap">
            <SplitHeading
              as="h1"
              lines={product.heroLines}
              className="product-hero__title"
              ariaLabel={product.name}
              immediate
            />
          </div>

          <div ref={metaBarRef} className="product-hero__meta-bar">
            <div className="page-hero__grid">
              <Link
                className="product-hero__cat-link"
                aria-label={product.categoryAriaLabel}
                href={product.categoryHref}
              >
                {product.categoryLabel.map((line, i) => (
                  <span key={i} style={{ display: "block" }}>
                    {line}
                  </span>
                ))}
              </Link>

              <p
                className="product-hero__origin"
                aria-label="Made in Sicily – Italy"
              >
                <span style={{ display: "block" }}>Made in</span>
                <span style={{ display: "block" }}>Sicily – Italy</span>
              </p>
            </div>
          </div>

          <div ref={jarRef} className="product-hero__jar">
            {/* Base glass jar photograph (995×1600) */}
            <img
              className="product-hero__jar-img"
              src={product.jarImg}
              alt={product.alt}
              width={475}
              height={764}
            />
            {/* Exact 3D-wrapped cylindrical Agrumea Farm packaging label (760×1222) */}
            <img
              className="product-hero__jar-label"
              src={product.jarLabelImg}
              alt=""
              aria-hidden="true"
              width={475}
              height={764}
            />
            {/* Subtle interactive cylindrical glass highlight */}
            <span
              className="product-hero__jar-sheen"
              aria-hidden="true"
              style={{
                background: `linear-gradient(90deg, rgba(255,255,255,0) ${Math.max(0, sheenX - 18)}%, rgba(255,255,255,0.16) ${sheenX}%, rgba(255,255,255,0) ${Math.min(100, sheenX + 18)}%)`,
              }}
            />
          </div>
        </div>
      </section>

      {/* Product Intro */}
      <PageIntro
        variant="product"
        allergens={
          product.allergens ? (
            <p>
              {product.allergens.strong ? (
                <strong style={{ fontWeight: 600 }}>
                  {product.allergens.text}
                </strong>
              ) : (
                product.allergens.text
              )}
            </p>
          ) : undefined
        }
      >
        {product.introParagraphs.map((para, idx) => (
          <p key={idx}>
            {para.parts.map((part, pIdx) =>
              part.strong ? (
                <strong key={pIdx} style={{ fontWeight: 700 }}>
                  {part.text}
                </strong>
              ) : (
                <span key={pIdx}>{part.text}</span>
              )
            )}
          </p>
        ))}
      </PageIntro>

      {/* Product Meta */}
      <section className="product-meta">
        <div style={{ padding: "0 clamp(30px, 2vw, 40px)", width: "100%" }}>
          <div className="page-hero__grid">
            <div className="product-meta__inner">
              <div className="product-meta__col-tips">
                <p className="product-meta__label">Useful tips</p>
                <p className="product-meta__text">{product.tips}</p>
              </div>

              <div className="product-meta__col-weights">
                <p className="product-meta__label">Available weights</p>
                <ul className="product-meta__weights">
                  {product.weights.map((w) => (
                    <li key={w} className="weight-pill">
                      {w}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="product-meta__col-shelf">
                <p className="product-meta__label">Shelf life</p>
                <p className="product-meta__text">{product.shelfLife}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Part 5: Photo Slider */}
      <PhotoSlider />

      {/* Part 6: Other Products */}
      <OtherProducts currentSlug={product.slug} />

      {/* Part 4: Footer */}
      <SiteFooter />
    </div>
  );
}
