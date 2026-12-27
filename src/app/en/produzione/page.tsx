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
  {
    product: "Navel Oranges for Fresh Consumption",
    availability: "November 20 — January 15",
  },
  {
    product: "Navel Oranges for Juicing",
    availability: "November 20 — January 15",
  },
  {
    product: "Moro Oranges for Fresh Consumption",
    availability: "January 15 — February 28",
  },
  {
    product: "Moro Oranges for Juicing",
    availability: "January 15 — February 28",
  },
  {
    product: "Siracusa Femminello Lemon for Fresh Consumption",
    availability: "November 15 — April 15",
  },
  {
    product: "Late Ciaculli Mandarin for Fresh Consumption",
    availability: "January 15 — February 28",
  },
  {
    product: "Pomegranate var. Wonderful and var. Dente di Cavallo",
    availability: "October 01 — November 31",
  },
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
      <section id="agrumi" className="produzione-section">
        <div className="produzione-section__inner">
          <SplitHeading
            as="h2"
            lines={["Citrus Fruits"]}
            className="other-products__heading"
          />

          <p className="produzione-section__copy">
            Fragrant and juicy, our Sicilian citrus fruits are the heart of
            Agrumea Farm. We cultivate: blonde oranges, red oranges of the Moro
            variety and lemons of the Femminello Siracusano variety. Each fruit
            has its own season, its own character and its own story. We care
            for our plants with respect and harvest only when the fruit is
            ready, honouring the rhythms of nature and the traditions of those
            who came before us. Because a true Sicilian citrus fruit needs
            nothing else, only time and care.
          </p>

          <h3 className="produzione-section__subhead">Crates / Box da: 10Kg</h3>

          <div className="produzione-table">
            <div className="produzione-table__row produzione-table__row--head produzione-table__row--citrus">
              <span className="product-meta__label">Product</span>
              <span className="product-meta__label">Availability</span>
            </div>

            {CITRUS_ROWS.map((row) => (
              <div
                key={row.product}
                className="produzione-table__row produzione-table__row--citrus"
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
        className="produzione-section produzione-section--nuts"
      >
        <div className="produzione-section__inner">
          <SplitHeading
            as="h2"
            lines={["Pistachios & Almonds"]}
            className="other-products__heading"
          />

          <p className="produzione-section__copy">
            Our dried fruits consist of almonds and pistachios. Among our
            almonds, we offer the Tuono variety: sweet, fragrant and versatile,
            telling the story of authentic Sicily. Our Sicilian pistachio, grown
            on volcanic soils rich in minerals, is harvested following the
            natural rhythms of the plant
          </p>

          <h3 className="produzione-section__subhead">
            VACUUM-PACKED / AVAILABLE ALL YEAR ROUND
          </h3>

          <div className="produzione-table">
            <div className="produzione-table__row produzione-table__row--head produzione-table__row--nuts">
              <span className="product-meta__label">Product</span>
              <span className="product-meta__label">Weight</span>
              <span className="product-meta__label">Pcs x Ctn</span>
            </div>

            {NUTS_ROWS.map((row, idx) => (
              <div
                key={idx}
                className="produzione-table__row produzione-table__row--nuts"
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
      <div style={{ marginBottom: "clamp(4rem, calc(6.25rem * 2), 999999px)" }}>
        <PhotoSlider />
      </div>

      {/* Part 4: Footer */}
      <SiteFooter />
    </div>
  );
}
