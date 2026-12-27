"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageHero from "@/components/PageHero";
import PageIntro from "@/components/PageIntro";
import SplitHeading from "@/components/SplitHeading";
import SiteFooter from "@/components/SiteFooter";
import {
  PearSvg,
  EggplantSvg,
  BlackberrySvg,
  TomatoSvg,
} from "@/components/FruitSvgs";

gsap.registerPlugin(ScrollTrigger);

export default function ChiSiamoClient() {
  const pauseSectionRef = useRef<HTMLElement>(null);
  const pauseStageRef = useRef<HTMLDivElement>(null);
  const pearRef = useRef<HTMLDivElement>(null);
  const eggplantRef = useRef<HTMLDivElement>(null);
  const blackberryRef = useRef<HTMLDivElement>(null);
  const tomatoRef = useRef<HTMLDivElement>(null);
  const pauseQuoteRef = useRef<HTMLParagraphElement>(null);
  const visionFgRef = useRef<HTMLDivElement>(null);
  const closingParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 481px)", () => {
      if (pauseSectionRef.current && pauseStageRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pauseSectionRef.current,
            start: "top top",
            end: "bottom bottom",
            pin: pauseStageRef.current,
            scrub: true,
          },
        });

        if (pearRef.current) {
          tl.fromTo(
            pearRef.current,
            { x: 376.5, y: 207.5, scale: 0.5 },
            { x: 0, y: 0, scale: 1, ease: "none" },
            0
          );
        }
        if (eggplantRef.current) {
          tl.fromTo(
            eggplantRef.current,
            { x: 469, y: -434, scale: 0.28 },
            { x: 0, y: 0, scale: 1, ease: "none" },
            0
          );
        }
        if (blackberryRef.current) {
          tl.fromTo(
            blackberryRef.current,
            { x: -309.5, y: -375.5, scale: 0.5 },
            { x: 0, y: 0, scale: 1, ease: "none" },
            0
          );
        }
        if (tomatoRef.current) {
          tl.fromTo(
            tomatoRef.current,
            { x: -416, y: 161, scale: 1.67 },
            { x: 0, y: 0, scale: 1, ease: "none" },
            0
          );
        }
        if (pauseQuoteRef.current) {
          tl.fromTo(
            pauseQuoteRef.current,
            { opacity: 0, y: 24, scale: 0.96 },
            { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: "power2.out" },
            0.25
          );
        }
      }
    });

    mm.add("all", () => {
      if (visionFgRef.current) {
        gsap.fromTo(
          visionFgRef.current,
          { y: 46.1 },
          {
            y: -215.14,
            ease: "none",
            scrollTrigger: {
              trigger: visionFgRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (closingParallaxRef.current) {
        gsap.fromTo(
          closingParallaxRef.current,
          { y: -96.92 },
          {
            y: 96.92,
            ease: "none",
            scrollTrigger: {
              trigger: closingParallaxRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div>
      {/* Part 27: Hero */}
      <PageHero
        title="About"
        subtitleLines={["A treasure guarded since 1968"]}
        imageSrc="/assets/en-chi-siamo-2/01-agrumea-farm-a-sicilian-farm-and.webp"
        imageAlt="Agrumea Farm – A Sicilian farm and food production business"
      />

      {/* Part 28: First Intro */}
      <PageIntro>
        <p>
          Our story is rooted in Floridia (Syracuse), just a few kilometers from
          the town center, where our grandfather purchased his first citrus
          grove 50 years ago, recognizing in those trees a priceless heritage of
          aromas and flavors. A story that spans generations, all the way to the
        </p>
        <p>
          present day. Today, this &quot;treasure&quot; is in our hands, and we
          protect it with the same love as always, tending to each individual
          plant to harvest the finest fruit, respecting nature&apos;s rhythms
          and caring for the land.
        </p>
      </PageIntro>

      {/* Part 29: Scroll-pinned Fruit Pause */}
      <section ref={pauseSectionRef} className="about-pause">
        <div ref={pauseStageRef} className="about-pause__stage">
          <p ref={pauseQuoteRef} className="about-pause__quote">
            {"IT’S NOT JUST A BRAND,\nBUT A PROMISE THAT HAS BEEN KEPT\nOVER TIME."}
          </p>
          <div ref={pearRef} className="about-pause__fruit about-pause__pear">
            <PearSvg className="about-pause__svg about-pause__svg--pear" />
          </div>
          <div
            ref={eggplantRef}
            className="about-pause__fruit about-pause__eggplant"
          >
            <EggplantSvg className="about-pause__svg about-pause__svg--eggplant" />
          </div>
          <div
            ref={blackberryRef}
            className="about-pause__fruit about-pause__blackberry"
          >
            <BlackberrySvg className="about-pause__svg about-pause__svg--blackberry" />
          </div>
          <div
            ref={tomatoRef}
            className="about-pause__fruit about-pause__tomato"
          >
            <TomatoSvg className="about-pause__svg about-pause__svg--tomato" />
          </div>
        </div>
      </section>

      {/* Part 30: Second Intro */}
      <PageIntro variant="about-2">
        <p>
          Since 2018, with the arrival of a new, highly specialized generation,
          holding degrees in Agriculture and Food Technology, we made the
          decision to convert the entire farm to organic farming. We introduced
          innovations such as fully automated irrigation to minimize water
          waste, planted a pistachio and almond grove, installed photovoltaic
          panels for complete energy autonomy, and closed the supply chain by
          creating our own processing laboratory. Here we produce a full line of
          jams and preserves, savory pestos to accompany meals, pasta sauces,
          and sweet spreads perfect for breakfast. We process our own raw
          materials directly, to bring you the pure essence of quality,
          handcrafted, just like in the old days.
        </p>
      </PageIntro>

      {/* Part 31: Vision */}
      <section
        className="vision"
        style={{
          marginTop: "clamp(6rem, calc(6.25rem * 2), 999999px)",
          width: "100%",
        }}
      >
        <div
          style={{
            aspectRatio: "1517 / 1230",
            maxHeight: "1226px",
            overflow: "hidden",
            position: "relative",
            width: "100%",
          }}
        >
          <img
            src="/assets/en-chi-siamo-6/01-aivxv6lqnvzver1t-fondo-result.webp"
            alt=""
            width={1512}
            height={1226}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              zIndex: 0,
            }}
          />
          <SplitHeading as="h2" lines={["Vision"]} className="vision__heading" />
          <div
            ref={visionFgRef}
            style={{
              position: "absolute",
              top: "-4.69%",
              bottom: "-20.66%",
              left: "-8.11%",
              right: "-8.11%",
              pointerEvents: "none",
              zIndex: 2,
            }}
          >
            <img
              src="/assets/en-chi-siamo-6/02-sebastiano-piazza.webp"
              alt="Sebastiano Piazza"
              width={1757}
              height={1537}
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>
          <p className="vision__caption">
            {"Growing the future,\nstarting from the earth."}
          </p>
        </div>
      </section>

      {/* Part 32: Third Intro */}
      <PageIntro>
        <p>
          We preserve the authentic flavor of our fruit through careful, slow,
          and artisanal processing that honors nature&apos;s rhythms and
          reflects the true essence of our land. We are committed to delivering
          a genuine, high-quality product, from raw materials to the finished
          jar.
        </p>
      </PageIntro>

      {/* Part 33: Closing Image */}
      <section
        className="about-closing"
        style={{
          marginTop: "100px",
          marginBottom: "clamp(6rem, calc(6.25rem * 2), 999999px)",
          width: "100%",
        }}
      >
        <div style={{ padding: "0 clamp(30px, 2vw, 40px)", width: "100%" }}>
          <div className="page-hero__grid">
            <div className="about-closing__col">
              <div
                style={{
                  aspectRatio: "1002 / 790",
                  borderRadius: "var(--r4)",
                  overflow: "hidden",
                  position: "relative",
                  width: "100%",
                }}
              >
                <div
                  ref={closingParallaxRef}
                  style={{
                    position: "absolute",
                    top: "-14%",
                    bottom: "-14%",
                    left: 0,
                    right: 0,
                  }}
                >
                  <img
                    src="/assets/en-chi-siamo-8/01-agrumea-farm-jars.webp"
                    alt="Agrumea Farm Jars"
                    width={960}
                    height={969}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Part 4: Footer */}
      <SiteFooter />

      <style jsx global>{`
        .about-pause {
          min-height: 250vh;
          overflow-x: clip;
          position: relative;
          width: 100%;
        }
        .about-pause__stage {
          height: 100vh;
          position: relative;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .about-pause__quote {
          color: var(--c2);
          font-family: var(--f2);
          font-size: clamp(1.4rem, 2.35vw, 2.55rem);
          font-weight: 400;
          line-height: 1.15;
          margin: 0;
          max-width: min(860px, 72vw);
          padding: 0 24px;
          position: relative;
          text-align: center;
          text-transform: uppercase;
          white-space: pre-line;
          z-index: 1;
        }
        .about-pause__fruit {
          position: absolute;
          pointer-events: none;
        }
        .about-pause__pear {
          left: calc(25.1% - 10.68vw);
          top: calc(22.1% - 17vw);
          width: 21.36vw;
          z-index: 2;
        }
        .about-pause__eggplant {
          left: calc(19% - 16vw);
          top: calc(107.6% - 22vw);
          width: 32vw;
          z-index: 2;
        }
        .about-pause__blackberry {
          left: calc(70.5% - 10.68vw);
          top: calc(100.5% - 16.1vw);
          width: 21.35vw;
          z-index: 2;
        }
        .about-pause__tomato {
          left: calc(77.5% - 11.9vw);
          top: calc(28.4% - 11.4vw);
          width: 23.79vw;
          z-index: 3;
        }
        .about-pause__svg {
          display: block;
          width: 100%;
          height: auto;
        }
        .about-pause__svg--pear {
          transform: rotate(35.23deg);
          transform-origin: 58% 85%;
        }
        .about-pause__svg--eggplant {
          transform: rotate(5deg);
          transform-origin: 160% 169%;
        }
        .about-pause__svg--blackberry {
          transform: rotate(-24.03deg);
          transform-origin: 65% 84%;
        }
        .about-pause__svg--tomato {
          transform: rotate(-15deg);
          transform-origin: 25% 24%;
        }
        .vision__heading {
          color: var(--c3);
          font-family: var(--f2);
          font-size: calc(100vw * 0.257);
          font-weight: 400;
          left: 50%;
          line-height: 1;
          margin: 0;
          position: absolute;
          text-align: center;
          text-transform: uppercase;
          top: 0;
          transform: translateX(-50%);
          width: 100%;
          z-index: 1;
        }
        .vision__caption {
          color: var(--c3);
          font-size: calc(100vw * 0.0204);
          left: 30.1%;
          line-height: 1.3;
          margin: 0;
          max-width: 38%;
          position: absolute;
          text-align: center;
          top: 40.3%;
          transform: translateX(-50%);
          white-space: pre-line;
          z-index: 3;
        }
        .about-closing__col {
          grid-column: 3 / -3;
        }
        @media (max-width: 1024px) {
          .about-closing__col {
            grid-column: 1 / -1;
          }
        }
        @media (max-width: 480px) {
          .about-pause {
            min-height: auto;
          }
          .about-pause__stage {
            height: 68vh;
            min-height: 440px;
            margin: 48px 0;
          }
          .about-pause__quote {
            font-size: clamp(1.2rem, 5vw, 1.65rem);
            max-width: 82vw;
            opacity: 1 !important;
          }
          .about-pause__tomato {
            left: calc(82% - 20vw);
            top: 4%;
            width: 34vw;
          }
          .about-pause__pear {
            left: 4%;
            top: 2%;
            width: 30vw;
          }
          .about-pause__blackberry {
            left: 64%;
            top: 66%;
            width: 30vw;
          }
          .about-pause__eggplant {
            left: 2%;
            top: 62%;
            width: 36vw;
          }
          .vision__caption {
            font-size: clamp(0.95rem, 3.6vw, 1.2rem);
            left: 34%;
            max-width: 56%;
            top: 28%;
          }
          .vision__heading {
            top: 10px;
          }
        }
      `}</style>
    </div>
  );
}
