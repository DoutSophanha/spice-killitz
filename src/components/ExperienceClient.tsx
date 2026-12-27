"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageHero from "@/components/PageHero";
import PageIntro from "@/components/PageIntro";
import SplitHeading from "@/components/SplitHeading";
import SiteFooter from "@/components/SiteFooter";

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE_CARDS = [
  {
    num: "01.",
    title: "The Golden Path\n(your basket)",
    duration: "1 hour and 30 minutes",
    experience:
      "Grab your basket, each guest will be able to pick citrus fruits directly from the tree to take home, learning how to recognise the perfect stage of ripeness.",
    included:
      "Guided walk through the rows of trees, explanation of the varieties and organic farming techniques.",
    img: "/assets/en-experience-5/01-agrumea-farm-esperienza-il-perco.webp",
    alt: "Agrumea Farm  - Esperienza - Il Percorso dell'Oro",
  },
  {
    num: "02.",
    title: "Flavour Workshop\n(from Plant to Jar)",
    duration: "1 hour and 30 minutes",
    experience:
      "Each participant will prepare their own personalised jar, complete with a handwritten label, to take home and treasure in their own pantry.",
    included:
      "A hands-on workshop where our experts reveal the secrets behind making authentic citrus jam or a Mediterranean pesto.",
    img: "/assets/en-experience-5/02-agrumea-farm-esperienza-officina.webp",
    alt: "Agrumea Farm - Esperienza - Officina del Gusto",
  },
  {
    num: "03.",
    title: "The Citrus Gathering\n(sensory tasting)",
    duration: "1 hour and 30 minutes",
    experience:
      "A gastronomic journey engaging all the senses, in the shade of our trees or in our dedicated tasting room",
    included:
      "Tasting of bruschetta and local cheeses paired with our homemade jams, fresh seasonal juices and local wines.",
    img: "https://images.prismic.io/agrumea-site/aiu8IqlQnVZVEQ9X_fiore_result.webp?auto=format%2Ccompress&w=1920",
    alt: "Agrumea Farm - Esperienza - Il Convivio Agrumato",
  },
];

export default function ExperienceClient() {
  const leftLabelRef = useRef<HTMLParagraphElement>(null);
  const rightLabelRef = useRef<HTMLParagraphElement>(null);
  const cardsSectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrimRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1025px)", () => {
      if (leftLabelRef.current) {
        gsap.fromTo(
          leftLabelRef.current,
          { y: -110 },
          {
            y: 110,
            ease: "none",
            scrollTrigger: {
              trigger: leftLabelRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (rightLabelRef.current) {
        gsap.fromTo(
          rightLabelRef.current,
          { y: 110 },
          {
            y: -110,
            ease: "none",
            scrollTrigger: {
              trigger: rightLabelRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    mm.add("(min-width: 769px)", () => {
      if (cardsSectionRef.current && stageRef.current) {
        const cards = cardRefs.current.filter((c): c is HTMLElement => Boolean(c));
        if (cards.length === 3) {
          gsap.set(cards[1], { yPercent: 108 });
          gsap.set(cards[2], { yPercent: 108 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: cardsSectionRef.current,
              start: "top top",
              end: "bottom bottom",
              pin: stageRef.current,
              scrub: true,
            },
          });

          tl.to(
            cards[0],
            {
              scale: 0.85,
              rotateX: 8,
              rotateZ: -3.5,
              x: -9.6,
              duration: 1,
              ease: "none",
            },
            0
          )
            .to(
              scrimRefs.current[0],
              { opacity: 0.24, duration: 1, ease: "none" },
              0
            )
            .to(cards[1], { yPercent: 0, duration: 1, ease: "none" }, 0)
            .to(
              cards[1],
              {
                scale: 0.85,
                rotateX: 8,
                rotateZ: -3.5,
                x: -9.6,
                duration: 1,
                ease: "none",
              },
              1
            )
            .to(
              scrimRefs.current[1],
              { opacity: 0.24, duration: 1, ease: "none" },
              1
            )
            .to(cards[2], { yPercent: 0, duration: 1, ease: "none" }, 1);
        }
      }
    });

    return () => mm.revert();
  }, []);

  return (
    <div>
      {/* Part 23: Hero */}
      <PageHero
        title="Experience"
        subtitleLines={["An experience", "of places", "and flavours"]}
        imageSrc="/assets/en-experience-2/01-an-experience-of-places-and-flav.webp"
        imageAlt="An experience of places and flavours in Sicily"
      />

      {/* Part 24: Intro */}
      <PageIntro>
        <p>
          We believe that to truly understand the flavour of an orange or the
          intensity of a jam, you need to sink your feet into the soil where
          they were born. We invite you to discover our citrus grove not as
          spectators, but as protagonists. Among the scents of blossoming
          flowers and the gold of fruits ready for harvest, we have created
          paths designed for those who seek authenticity, the silence of nature
          and the pleasure of sharing.
        </p>
      </PageIntro>

      {/* Parts 25 & 26: Experience Proposals */}
      <section
        className="experience-proposals"
        style={{
          backgroundColor: "#f39200",
          marginTop: "clamp(6rem, calc(6.25rem * 2), 999999px)",
          paddingTop: "clamp(6rem, calc(6.25rem * 2), 999999px)",
          paddingBottom: "clamp(4rem, 6vw, 8rem)",
          width: "100%",
        }}
      >
        {/* Part 25: Header */}
        <div style={{ padding: "0 clamp(30px, 2vw, 40px)", width: "100%" }}>
          <div className="page-hero__grid">
            <header
              style={{
                gridColumn: "span 12",
                position: "relative",
              }}
            >
              <SplitHeading
                as="h2"
                lines={["Discover", "our", "experiences"]}
                className="exp-proposals__title"
              />
              <p ref={leftLabelRef} className="exp-proposals__float-left">
                Harvesting
                <br />
                &amp; Tasting
              </p>
              <p ref={rightLabelRef} className="exp-proposals__float-right">
                Flavours
                <br />
                &amp; Tastings
              </p>
            </header>
          </div>
        </div>

        {/* Part 26: Pinned 3D Cards */}
        <div
          ref={cardsSectionRef}
          className="exp-cards-wrap"
          style={{
            marginTop: "clamp(6rem, calc(6.25rem * 2), 999999px)",
            padding: "0 clamp(30px, 2vw, 40px)",
            minHeight: "300vh",
            width: "100%",
          }}
        >
          <div ref={stageRef} className="exp-cards-stage">
            <div className="exp-cards-frame">
              {EXPERIENCE_CARDS.map((card, idx) => (
                <article
                  key={card.num}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className="exp-card"
                  style={{ zIndex: idx + 3 }}
                >
                  <div className="exp-card__media">
                    <img
                      className="exp-card__img"
                      src={card.img}
                      alt={card.alt}
                      width={413}
                      height={791}
                      onError={(e) => {
                        e.currentTarget.src =
                          "/assets/shared-5/03-gjcs5efipn-hxgmj-piantaagrumi-re.webp";
                      }}
                    />
                  </div>
                  <div
                    ref={(el) => {
                      scrimRefs.current[idx] = el;
                    }}
                    className="exp-card__scrim"
                    aria-hidden="true"
                  />
                  <div className="exp-card__body">
                    <p className="exp-card__num">{card.num}</p>
                    <div className="exp-card__head">
                      <h3 className="exp-card__title">{card.title}</h3>
                      <div>
                        <p className="exp-card__label">Duration</p>
                        <p className="exp-card__copy">{card.duration}</p>
                      </div>
                    </div>
                    <div className="exp-card__cols">
                      <div>
                        <p className="exp-card__label">The Experience</p>
                        <p className="exp-card__copy">{card.experience}</p>
                      </div>
                      <div>
                        <p className="exp-card__label">What’s included</p>
                        <p className="exp-card__copy">{card.included}</p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Part 4: Footer */}
      <SiteFooter />

      <style jsx global>{`
        .exp-proposals__title {
          color: var(--c1);
          font-family: var(--f2);
          font-size: clamp(4.1rem, calc(2.65rem + 5.95vw), 999999px);
          font-weight: 400;
          line-height: 1;
          margin: 0 auto;
          max-width: 72%;
          text-align: center;
          text-transform: uppercase;
        }
        .exp-proposals__float-left {
          color: var(--c3);
          font-size: clamp(1.125rem, calc(1.085rem + 0.165vw), 1.25rem);
          font-weight: 600;
          line-height: 1.3;
          margin: 0;
          position: absolute;
          right: calc(50% + clamp(4.1rem, calc(2.65rem + 5.95vw), 999999px) * 2.7);
          text-align: right;
          text-transform: uppercase;
          top: 42%;
        }
        .exp-proposals__float-right {
          color: var(--c3);
          font-size: clamp(1.125rem, calc(1.085rem + 0.165vw), 1.25rem);
          font-weight: 600;
          left: calc(50% + clamp(4.1rem, calc(2.65rem + 5.95vw), 999999px) * 2.71);
          line-height: 1.3;
          margin: 0;
          position: absolute;
          text-transform: uppercase;
          top: 23%;
        }
        .exp-cards-stage {
          align-items: center;
          display: flex;
          height: 100vh;
          justify-content: center;
          perspective: 1400px;
          width: 100%;
        }
        .exp-cards-frame {
          aspect-ratio: 16 / 9;
          position: relative;
          width: min(1206px, 83.3333%);
        }
        .exp-card {
          background-color: var(--c10);
          border-radius: var(--r4);
          inset: 0;
          display: flex;
          gap: clamp(30px, 3.9vw, 60px);
          height: 100%;
          overflow: hidden;
          padding: 30px;
          position: absolute;
          transform-style: preserve-3d;
          width: 100%;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.08);
        }
        .exp-card__scrim {
          background-color: #000;
          border-radius: var(--r4);
          inset: 0;
          opacity: 0;
          pointer-events: none;
          position: absolute;
          z-index: 4;
        }
        .exp-card__media {
          border-radius: var(--r4);
          flex: 0 0 36%;
          overflow: hidden;
          position: relative;
        }
        .exp-card__img {
          display: block;
          height: 100%;
          width: 100%;
          object-fit: cover;
        }
        .exp-card__body {
          display: flex;
          flex: 1;
          flex-direction: column;
          justify-content: space-between;
        }
        .exp-card__num {
          color: var(--c2);
          font-family: var(--f2);
          font-size: clamp(4.1rem, calc(2.65rem + 5.95vw), 999999px);
          line-height: 1;
          margin: 0;
        }
        .exp-card__head {
          align-items: start;
          display: grid;
          gap: clamp(24px, 2.6vw, 42px);
          grid-template-columns: 6fr 2fr;
        }
        .exp-card__title {
          color: var(--c2);
          font-family: var(--f2);
          font-size: 32px;
          font-weight: 400;
          line-height: 41.6px;
          margin: 0;
          max-width: 460px;
          text-transform: uppercase;
          white-space: pre-line;
        }
        .exp-card__label {
          color: var(--c2);
          font-weight: 600;
          margin: 0 0 4px 0;
          text-transform: uppercase;
        }
        .exp-card__copy {
          margin: 0;
        }
        .exp-card__cols {
          display: grid;
          gap: clamp(24px, 2.6vw, 42px);
          grid-template-columns: 1fr 1fr;
        }
        @media (max-width: 1024px) {
          .exp-proposals__title {
            max-width: 86%;
          }
          .exp-proposals__float-left,
          .exp-proposals__float-right {
            display: none;
          }
          .exp-cards-frame {
            height: min(740px, calc(100vh - 80px));
            width: 100%;
          }
          .exp-card {
            flex-direction: column;
          }
          .exp-card__media {
            flex: 0 0 42%;
          }
          .exp-card__num {
            font-size: clamp(2.5rem, 1rem + 4vw, 4rem);
          }
        }
        @media (max-width: 768px) {
          .exp-proposals__title {
            max-width: 100%;
            font-size: clamp(2.5rem, 10vw, 4rem);
          }
          .exp-cards-wrap {
            min-height: auto !important;
            margin-top: 56px !important;
          }
          .exp-cards-stage {
            display: block;
            height: auto;
          }
          .exp-cards-frame {
            aspect-ratio: auto;
            height: auto;
            width: 100%;
          }
          .exp-card {
            position: relative;
            inset: auto;
            margin-bottom: 24px;
            padding: 20px 20px 32px;
            height: auto;
            gap: 24px;
            transform: none !important;
          }
          .exp-card__media {
            flex: none;
            height: clamp(240px, 56vw, 380px);
            width: 100%;
          }
          .exp-card__body {
            gap: 20px;
          }
          .exp-card__head {
            grid-template-columns: 1fr;
            gap: 16px;
          }
          .exp-card__title {
            font-size: clamp(1.35rem, 5vw, 1.85rem);
            line-height: 1.25;
          }
          .exp-card__cols {
            grid-template-columns: 1fr;
            gap: 18px;
          }
        }
      `}</style>
    </div>
  );
}
