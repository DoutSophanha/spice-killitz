import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageIntro from "@/components/PageIntro";
import SplitHeading from "@/components/SplitHeading";
import PhotoSlider from "@/components/PhotoSlider";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Citrus and Dried Fruit Production | Agrumea Farm",
};

const CITRUS_ROWS = [
  { product: "Navel Oranges for Fresh Consumption", availability: "November 20 — January 15" },
  { product: "Navel Oranges for Juicing", availability: "November 20 — January 15" },
  { product: "Moro Oranges for Fresh Consumption", availability: "January 15 — February 28" },
  { product: "Moro Oranges for Juicing", availability: "January 15 — February 28" },
  { product: "Siracusa Femminello Lemon for Fresh Consumption", availability: "November 15 — April 15" },
  { product: "Late Ciaculli Mandarin for Fresh Consumption", availability: "January 15 — February 28" },
  { product: "Pomegranate var. Wonderful and var. Dente di Cavallo", availability: "October 01 — November 31" },
];

const NUTS_ROWS = [
  { product: "Shelled Almonds", weight: "500g", pcs: "12" },
  { product: "Shelled Pistachios", weight: "500g", pcs: "12" },
  { product: "Shelled Almonds", weight: "1kg", pcs: "8" },
  { product: "Shelled Pistachios", weight: "1kg", pcs: "8" },
];

export default function ProduzionePage() {
  return (
    <div className="produzione-page">
      {/* Part 19: Hero */}
      <PageHero
        title="Production"
        subtitleLines={["The bounty", "of our land"]}
        imageSrc="/assets/en-produzione-2/01-production-of-sicilian-citrus-fr.webp"
        imageAlt="Production of Sicilian citrus fruits and nuts"
      />

      {/* Part 20: Intro */}
      <PageIntro>
        <p>
          Our daily life is made of fragrant citrus fruits, freshly harvested
          almonds and emerald green pistachios, we respect our land and its
          rhythms. We cultivate, transform and preserve with the same care,
          generation after generation. This is Agrumea Farm.
        </p>
      </PageIntro>

      {/* Part 21: Citrus Fruits (#agrumi) */}
      <section
        id="agrumi"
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
            lines={["Citrus Fruits"]}
            className="other-products__heading"
          />

          <p
            style={{
              fontSize: "clamp(1.125rem, calc(1.085rem + 0.165vw), 1.25rem)",
              lineHeight: 1.3,
              margin: "60px 0 0 0",
              maxWidth: "714.8px",
              textAlign: "center",
            }}
          >
            Fragrant and juicy, our Sicilian citrus fruits are the heart of
            Agrumea Farm. We cultivate: blonde oranges, red oranges of the Moro
            variety and lemons of the Femminello Siracusano variety. Each fruit
            has its own season, its own character and its own story. We care
            for our plants with respect and harvest only when the fruit is
            ready, honouring the rhythms of nature and the traditions of those
            who came before us. Because a true Sicilian citrus fruit needs
            nothing else, only time and care.
          </p>

          <h3
            style={{
              fontSize: "clamp(1.125rem, calc(1.085rem + 0.165vw), 1.25rem)",
              fontWeight: 600,
              lineHeight: 1.3,
              margin: "100px 0 0 0",
              textAlign: "center",
              textTransform: "uppercase",
            }}
          >
            Crates / Box da: 10Kg
          </h3>

          <div
            style={{
              marginTop: "100px",
              maxWidth: "1200px",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 27%",
                columnGap: "clamp(12px, 1.45vw, 30px)",
                alignItems: "center",
                borderBottom: "1px solid var(--c1)",
                padding: "16px 0",
              }}
            >
              <span className="product-meta__label">Product</span>
              <span className="product-meta__label">Availability</span>
            </div>

            {CITRUS_ROWS.map((row) => (
              <div
                key={row.product}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 27%",
                  columnGap: "clamp(12px, 1.45vw, 30px)",
                  alignItems: "center",
                  borderBottom: "1px solid var(--c9)",
                  padding: "16px 0",
                  fontSize: "clamp(0.875rem, calc(1.085rem + 0.165vw), 1.25rem)",
                  lineHeight: 1.3,
                }}
              >
                <span>{row.product}</span>
                <span>{row.availability}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part 5: Photo Slider */}
      <PhotoSlider />

      {/* Part 22: Pistachios & Almonds (#pistacchi) */}
      <section
        id="pistacchi"
        style={{
          paddingTop: "clamp(6rem, calc(6.25rem * 2), 999999px)",
          marginBottom: "clamp(6rem, calc(6.25rem * 2), 999999px)",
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
            lines={["Pistachios & Almonds"]}
            className="other-products__heading"
          />

          <p
            style={{
              fontSize: "clamp(1.125rem, calc(1.085rem + 0.165vw), 1.25rem)",
              lineHeight: 1.3,
              margin: "60px 0 0 0",
              maxWidth: "714.8px",
              textAlign: "center",
            }}
          >
            Our dried fruits consist of almonds and pistachios. Among our
            almonds, we offer the Tuono variety: sweet, fragrant and versatile,
            telling the story of authentic Sicily. Our Sicilian pistachio, grown
            on volcanic soils rich in minerals, is harvested following the
            natural rhythms of the plant
          </p>

          <h3
            style={{
              fontSize: "clamp(1.125rem, calc(1.085rem + 0.165vw), 1.25rem)",
              fontWeight: 600,
              lineHeight: 1.3,
              margin: "100px 0 0 0",
              textAlign: "center",
              textTransform: "uppercase",
            }}
          >
            VACUUM-PACKED / AVAILABLE ALL YEAR ROUND
          </h3>

          <div
            style={{
              marginTop: "100px",
              maxWidth: "1200px",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.3fr 1fr 0.25fr",
                columnGap: "clamp(12px, 1.45vw, 30px)",
                alignItems: "center",
                borderBottom: "1px solid var(--c1)",
                padding: "16px 0",
              }}
            >
              <span className="product-meta__label">Product</span>
              <span className="product-meta__label">Weight</span>
              <span className="product-meta__label">Pcs x Ctn</span>
            </div>

            {NUTS_ROWS.map((row, idx) => (
              <div
                key={idx}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.3fr 1fr 0.25fr",
                  columnGap: "clamp(12px, 1.45vw, 30px)",
                  alignItems: "center",
                  borderBottom: "1px solid var(--c9)",
                  padding: "16px 0",
                  fontSize: "clamp(0.875rem, calc(1.085rem + 0.165vw), 1.25rem)",
                  lineHeight: 1.3,
                }}
              >
                <span>{row.product}</span>
                <span>{row.weight}</span>
                <span>{row.pcs}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Part 5: Second Photo Slider */}
      <div style={{ marginBottom: "clamp(6rem, calc(6.25rem * 2), 999999px)" }}>
        <PhotoSlider />
      </div>

      {/* Part 4: Footer */}
      <SiteFooter />
    </div>
  );
}
