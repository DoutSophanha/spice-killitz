"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PageHero from "@/components/PageHero";
import PageIntro from "@/components/PageIntro";
import SplitHeading from "@/components/SplitHeading";
import ProductCard from "@/components/ProductCard";
import SiteFooter from "@/components/SiteFooter";
import { getProductBySlug, type ProductItem } from "@/data/products";

gsap.registerPlugin(ScrollTrigger);

const MARMELLATE_SLUGS = [
  "marmellata_arancia",
  "fregole_bacche",
  "gelsi_neri",
  "pera_cannella",
];
const CREME_SLUGS = ["smeralda", "mennulata"];
const SALATI_SLUGS = ["smeraldo", "caponata", "pestorosso", "cipolla"];

const MONO_PACK_ROWS = [
  { product: "Orange Marmalade", shelfLife: "36 months", weight: "30g" },
  { product: "Mandarin Marmalade", shelfLife: "36 months", weight: "30g" },
  { product: "Extra Strawberry Jam", shelfLife: "36 months", weight: "30g" },
  { product: "Extra Cherry Jam", shelfLife: "36 months", weight: "30g" },
  { product: "Extra Apricot Jam", shelfLife: "36 months", weight: "30g" },
  { product: "Extra Fig Jam", shelfLife: "36 months", weight: "30g" },
  { product: "Zagara Honey", shelfLife: "36 months", weight: "30g" },
  { product: "Pistachio Spread", shelfLife: "18 months", weight: "30g" },
  { product: "Almond Spread", shelfLife: "18 months", weight: "30g" },
  { product: "Hazelnut Spread", shelfLife: "18 months", weight: "30g" },
];

function resolveProducts(slugs: string[]): ProductItem[] {
  return slugs
    .map((s) => getProductBySlug(s))
    .filter((p): p is ProductItem => Boolean(p));
}

export default function DispensaClient() {
  const picnicParallaxRef = useRef<HTMLDivElement>(null);
  const salatiFgRef = useRef<HTMLDivElement>(null);
  const monoParallaxRef = useRef<HTMLDivElement>(null);
  const outroParallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (picnicParallaxRef.current) {
        gsap.fromTo(
          picnicParallaxRef.current,
          { y: -77.31 },
          {
            y: 77.31,
            ease: "none",
            scrollTrigger: {
              trigger: picnicParallaxRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (salatiFgRef.current) {
        gsap.fromTo(
          salatiFgRef.current,
          { y: 46.29 },
          {
            y: -216.02,
            ease: "none",
            scrollTrigger: {
              trigger: salatiFgRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (monoParallaxRef.current) {
        gsap.fromTo(
          monoParallaxRef.current,
          { y: -75.3 },
          {
            y: 75.3,
            ease: "none",
            scrollTrigger: {
              trigger: monoParallaxRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (outroParallaxRef.current) {
        gsap.fromTo(
          outroParallaxRef.current,
          { y: -64 },
          {
            y: 64,
            ease: "none",
            scrollTrigger: {
              trigger: outroParallaxRef.current.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const marmellate = resolveProducts(MARMELLATE_SLUGS);
  const creme = resolveProducts(CREME_SLUGS);
  const salati = resolveProducts(SALATI_SLUGS);

  return (
    <div>
      {/* Part 11: Page Hero */}
      <PageHero
        title="Pantry"
        subtitleLines={["Our land, one jar at a time."]}
        imageSrc="/assets/en-dispensa-2/01-a-sicilian-lunch-featuring-produ.webp"
        imageAlt="A Sicilian lunch featuring produce from Agrumea Farm"
      />

      {/* Part 12: Page Intro */}
      <PageIntro>
        <p>
          We have selected the finest of our harvests to craft a line of
          ready-to-enjoy delicacies. La dispensa is a showcase of our artisanal
          creations - a signature pantry where the purity of our fruit meets
          only the finest ingredients.
        </p>
      </PageIntro>

      {/* Part 13: Marmelade & Jams (#marmellate) */}
      <section
        id="marmellate"
        style={{
          paddingTop: "clamp(6rem, calc(6.25rem * 2), 999999px)",
          width: "100%",
        }}
      >
        <div style={{ padding: "0 clamp(30px, 2vw, 40px)", width: "100%" }}>
          <div className="page-hero__grid">
            <SplitHeading
              as="h2"
              lines={["Marmelade & Jams"]}
              className="other-products__heading"
            />
          </div>

          <div
            className="dispensa-split"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
              columnGap: "clamp(12px, 1.45vw, 30px)",
              marginTop: "100px",
              alignItems: "stretch",
            }}
          >
            <div className="dispensa-split__media" style={{ gridColumn: "1 / span 7" }}>
              <figure
                style={{
                  aspectRatio: "875 / 631",
                  borderRadius: "var(--r4)",
                  margin: 0,
                  overflow: "hidden",
                  position: "relative",
                  width: "100%",
                }}
              >
                <div
                  ref={picnicParallaxRef}
                  style={{
                    position: "absolute",
                    top: "-14%",
                    bottom: "-14%",
                    left: 0,
                    right: 0,
                  }}
                >
                  <img
                    src="/assets/en-dispensa-4/01-picnic-with-sicilian-produce-jam.webp"
                    alt="Picnic with Sicilian produce – Jams and marmalades"
                    width={838}
                    height={773}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              </figure>
            </div>

            <div
              className="dispensa-split__text"
              style={{
                gridColumn: "9 / span 4",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "60px",
              }}
            >
              <p
                style={{
                  fontSize: "clamp(1.125rem, calc(1.085rem + 0.165vw), 1.25rem)",
                  lineHeight: 1.3,
                  margin: 0,
                }}
              >
                Sicilian artisanal marmalades and jams prepared the traditional
                way: pulp, peel and sugar slowly cook together to preserve their
                original colours and aromas, with a touch of innovation. Enjoy
                them at breakfast with warm bread, or pair them with aged
                cheeses and white meats.
              </p>

              <div>
                <p className="product-meta__label">Available weights</p>
                <ul className="product-meta__weights">
                  <li className="weight-pill weight-pill--solid">240g</li>
                  <li className="weight-pill weight-pill--solid">1.2kg</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: "100px" }}>
          <div
            className="dispensa-cards-row"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "15px",
              padding: "0 clamp(30px, 2vw, 40px)",
            }}
          >
            {marmellate.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Part 14: Spreadable creams (#creme) */}
      <section
        id="creme"
        style={{
          paddingTop: "clamp(6rem, calc(6.25rem * 2), 999999px)",
          width: "100%",
        }}
      >
        <div style={{ padding: "0 clamp(30px, 2vw, 40px)", width: "100%" }}>
          <div className="page-hero__grid">
            <SplitHeading
              as="h2"
              lines={["Spreadable creams"]}
              className="other-products__heading"
            />
          </div>

          <div
            className="dispensa-split"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
              columnGap: "clamp(12px, 1.45vw, 30px)",
              marginTop: "100px",
              alignItems: "stretch",
            }}
          >
            <div className="dispensa-split__media" style={{ gridColumn: "1 / span 7" }}>
              <div
                className="dispensa-creme-cards"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: "15px",
                  maxWidth: "718px",
                  width: "100%",
                }}
              >
                {creme.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            </div>

            <div
              className="dispensa-split__text"
              style={{
                gridColumn: "9 / span 4",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: "60px",
              }}
            >
              <p
                style={{
                  fontSize: "clamp(1.125rem, calc(1.085rem + 0.165vw), 1.25rem)",
                  lineHeight: 1.3,
                  margin: 0,
                }}
              >
                The art of transformation reaches its most indulgent expression.
                Our Sicilian artisanal creams are made through a slow process
                that enhances the finest qualities of pistachio and almond,
                blending them with creamy bases of the highest quality.
              </p>

              <div>
                <p className="product-meta__label">Available weights</p>
                <ul className="product-meta__weights">
                  <li className="weight-pill weight-pill--solid">190g</li>
                  <li className="weight-pill weight-pill--solid">1kg</li>
                  <li className="weight-pill weight-pill--solid">3kg</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Part 15 & 16: Savoury (#salati) */}
      <section
        id="salati"
        style={{
          paddingTop: "clamp(6rem, calc(6.25rem * 2), 999999px)",
          width: "100%",
        }}
      >
        <div style={{ width: "100%" }}>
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
              src="/assets/en-dispensa-6/01-aipuvweqx7-ew77t-fondo-salati-re.webp"
              alt=""
              width={1512}
              height={1226}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "50% 18%",
                zIndex: 0,
              }}
            />
            <SplitHeading
              as="h2"
              lines={["Savoury"]}
              className="salati-hero-heading"
            />
            <div
              ref={salatiFgRef}
              style={{
                position: "absolute",
                top: "-4.69%",
                bottom: "-21.17%",
                left: 0,
                right: 0,
                pointerEvents: "none",
                zIndex: 2,
              }}
            >
              <img
                src="/assets/en-dispensa-6/02-sughi-pat-e-salse-con-ingredient.webp"
                alt="Sughi, patè e salse con ingredienti siciliani"
                width={1512}
                height={1543}
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          </div>

          <div
            style={{
              padding: "100px clamp(30px, 2vw, 40px) 0",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "80px",
              textAlign: "center",
              maxWidth: "780px",
              margin: "0 auto",
            }}
          >
            <p
              style={{
                fontSize: "clamp(1.125rem, calc(1.085rem + 0.165vw), 1.25rem)",
                lineHeight: 1.3,
                margin: 0,
              }}
            >
              Here, the freshness of Sicilian citrus fruits meets the richness
              of the vegetable garden: from marmalades made with our finest
              fruits to pestos and pâtés prepared with selected vegetables,
              sun-dried tomatoes and fleshy olives. Each jar contains a recipe
              designed to preserve the integrity of the raw ingredients,
              bringing to the table the scent and warmth of a day in the
              countryside. Ideal as pasta sauces, aperitif snacks and toppings
              for gourmet bruschetta.
            </p>

            <div>
              <p className="product-meta__label">Available weights</p>
              <ul
                className="product-meta__weights"
                style={{ justifyContent: "center" }}
              >
                <li className="weight-pill weight-pill--solid">190g</li>
                <li className="weight-pill weight-pill--solid">1kg</li>
                <li className="weight-pill weight-pill--solid">3kg</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Part 16: Savoury 4-card row */}
        <div style={{ marginTop: "100px" }}>
          <div
            className="dispensa-cards-row"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "15px",
              padding: "0 clamp(30px, 2vw, 40px)",
            }}
          >
            {salati.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Part 17: Mono Pack (#monodose) */}
      <section
        id="monodose"
        style={{
          paddingTop: "clamp(6rem, calc(6.25rem * 2), 999999px)",
          width: "100%",
        }}
      >
        <div
          style={{
            padding: "0 clamp(30px, 2vw, 40px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <SplitHeading
            as="h2"
            lines={["Mono Pack"]}
            className="other-products__heading"
          />

          <p
            style={{
              fontSize: "clamp(1.125rem, calc(1.085rem + 0.165vw), 1.25rem)",
              lineHeight: 1.3,
              margin: "100px 0 0 0",
              maxWidth: "714.8px",
              textAlign: "center",
            }}
          >
            We know that breakfast is one of the most memorable moments of a
            guest’s stay. That is why we have captured the freshness of our
            fruits in an elegant and refined single-serve format. An Agrumea
            line dedicated to high-end hospitality, where the artisanal quality
            of our Sicilian jams and marmalades meets the practicality required
            by professional service. Bring the sunshine of our citrus grove
            directly to your guests’ table, ensuring hygiene, freshness and an
            unforgettable flavour from the very first taste.
          </p>

          <figure
            style={{
              aspectRatio: "1004 / 615",
              borderRadius: "var(--r4)",
              margin: "100px 0 0 0",
              maxWidth: "960.37px",
              overflow: "hidden",
              position: "relative",
              width: "100%",
            }}
          >
            <div
              ref={monoParallaxRef}
              style={{
                position: "absolute",
                top: "-14%",
                bottom: "-14%",
                left: 0,
                right: 0,
              }}
            >
              <img
                src="/assets/en-dispensa-8/01-single-serve-flavours-for-breakf.webp"
                alt="Single-serve flavours for breakfasts in hotels and B&Bs"
                width={960}
                height={753}
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
            </div>
          </figure>

          <div
            style={{
              marginTop: "100px",
              maxWidth: "1200px",
              width: "100%",
            }}
          >
            <div
              className="spec-table-row spec-table-row--head"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr auto",
                columnGap: "clamp(12px, 1.45vw, 30px)",
                alignItems: "center",
                borderBottom: "1px solid var(--c1)",
                padding: "16px 0",
              }}
            >
              <span className="product-meta__label">Product</span>
              <span className="product-meta__label">Shelf life</span>
              <span className="product-meta__label" style={{ textAlign: "right" }}>
                Weight
              </span>
            </div>

            {MONO_PACK_ROWS.map((row) => (
              <div
                key={row.product}
                className="spec-table-row"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr auto",
                  columnGap: "clamp(12px, 1.45vw, 30px)",
                  alignItems: "center",
                  borderBottom: "1px solid var(--c9)",
                  padding: "16px 0",
                  fontSize: "clamp(1.125rem, calc(1.085rem + 0.165vw), 1.25rem)",
                  lineHeight: 1.3,
                }}
              >
                <span>{row.product}</span>
                <span>{row.shelfLife}</span>
                <span style={{ textAlign: "right" }}>{row.weight}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part 18: Full-bleed Pantry Outro Photo (1512×851px) */}
      <section
        className="page-outro"
        style={{
          marginTop: "clamp(6rem, calc(6.25rem * 2), 999999px)",
          aspectRatio: "1512 / 851",
          maxHeight: "900px",
          overflow: "hidden",
          position: "relative",
          width: "100%",
        }}
      >
        <div
          ref={outroParallaxRef}
          style={{
            position: "absolute",
            top: "-10%",
            bottom: "-10%",
            left: 0,
            right: 0,
          }}
        >
          <img
            src="/assets/en-dispensa-9/01-dispensa-outro.jpg"
            alt="Agrumea Farm pantry jars — Sinfonia Barocca, Pere e Cannella, and Marmellata di Arance"
            width={1512}
            height={851}
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      </section>

      {/* Part 4: Footer */}
      <SiteFooter />

      <style jsx global>{`
        .salati-hero-heading {
          color: var(--c3);
          font-family: var(--f2);
          font-size: calc(100vw * 0.205);
          font-weight: 400;
          left: 50%;
          line-height: 1;
          margin: 0;
          position: absolute;
          text-align: center;
          text-transform: uppercase;
          top: calc(100vw * 0.016);
          transform: translateX(-50%);
          width: 100%;
          z-index: 1;
        }
        @media (max-width: 1024px) {
          .dispensa-split {
            grid-template-columns: 1fr !important;
            row-gap: 40px !important;
            margin-top: 56px !important;
          }
          .dispensa-split__media,
          .dispensa-split__text {
            grid-column: 1 / -1 !important;
          }
          .dispensa-split__text {
            gap: 36px !important;
            text-align: center;
          }
          .dispensa-split__text .product-meta__weights {
            justify-content: center;
          }
          .dispensa-creme-cards {
            max-width: none !important;
          }
          .dispensa-cards-row {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 480px) {
          .dispensa-cards-row,
          .dispensa-creme-cards {
            grid-template-columns: 1fr !important;
            padding: 0 20px !important;
          }
          .salati-hero-heading {
            top: 4%;
          }
          .page-outro {
            min-height: 240px;
          }
          .spec-table-row {
            font-size: 0.875rem !important;
            padding: 12px 0 !important;
            grid-template-columns: 1.4fr 1fr auto !important;
          }
        }
      `}</style>
    </div>
  );
}
