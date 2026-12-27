export interface ProductItem {
  slug: string;
  pageTitle: string;
  name: string;
  heroLines: string[];
  alt: string;
  category: "marmellate" | "creme" | "salati";
  categoryLabel: string[];
  categoryAriaLabel: string;
  categoryHref: string;
  jarImg: string;
  jarLabelImg: string;
  homeImg: string;
  homeLabelImg: string;
  cardImg: string;
  hoverBg: string;
  introParagraphs: Array<{
    parts: Array<{ text: string; strong?: boolean; em?: boolean }>;
  }>;
  allergens?: { text: string; strong?: boolean };
  tips: string;
  weights: string[];
  shelfLife: string;
}

export const PRODUCTS: ProductItem[] = [
  {
    slug: "smeraldo",
    pageTitle: "Smeraldo - Pistachio Pesto | Agrumea Farm",
    name: "Pistachio Pesto",
    heroLines: ["Pistachio", "Pesto"],
    alt: "Smeraldo - Pistachio pesto",
    category: "salati",
    categoryLabel: ["Savoury"],
    categoryAriaLabel: "Savoury",
    categoryHref: "/en/dispensa#salati",
    jarImg: "/assets/en-dispensa-smeraldo-2/01-smeraldo-pistachio-pesto.webp",
    jarLabelImg: "/assets/en-dispensa-smeraldo-2/02-canvas.png",
    homeImg: "/assets/en-4/01-smeraldo-pistachio-pesto.webp",
    homeLabelImg: "/assets/en-4/11-canvas.png",
    cardImg: "/assets/en-dispensa-7/01-pistachio-pesto.webp",
    hoverBg: "#e6ffc7",
    introParagraphs: [
      {
        parts: [
          {
            text: "Enveloping pesto. Ideal for traditional pasta dishes, warm bruschetta, or as an accompaniment to aged cheeses.",
          },
        ],
      },
      {
        parts: [
          { text: "Ingredients: " },
          { text: "pistachios (65%)", strong: true },
          { text: ", sunflower seed oil, salt. Origin of Pistachio: EU" },
        ],
      },
    ],
    allergens: { text: "pistachios", strong: true },
    tips: "Perfect for pairing with pasta dishes, focaccia, pizza, and bruschetta. Delicious when paired with mortadella or crispy guanciale! Keep away from direct sunlight. Once opened, keep refrigerated and consume within 3–4 days.",
    weights: ["190g", "1kg", "3kg"],
    shelfLife: "36 months",
  },
  {
    slug: "marmellata_arancia",
    pageTitle: "Organic Sliced Orange Marmalade | Agrumea Farm",
    name: "Orange Marmalade",
    heroLines: ["Orange Marmalade"],
    alt: "Sliced Orange Marmalade",
    category: "marmellate",
    categoryLabel: ["Marmelade", "and Jams"],
    categoryAriaLabel: "Marmelade and Jams",
    categoryHref: "/en/dispensa#marmellate",
    jarImg: "/assets/en-dispensa-marmellata_arancia-2/01-sliced-orange-marmalade.webp",
    jarLabelImg: "/assets/en-dispensa-marmellata_arancia-2/02-canvas.png",
    homeImg: "/assets/en-4/02-sliced-orange-marmalade.webp",
    homeLabelImg: "/assets/en-4/12-canvas.png",
    cardImg: "/assets/shared-6/04-orange-marmalade.webp",
    hoverBg: "#ffe9d7",
    introParagraphs: [
      {
        parts: [
          {
            text: "Fresh and citrusy, perfectly balancing sweet and bitter notes. Vibrant aromas meet a smooth, velvety texture. Ingredients: Orange (sliced pulp and peel)*, sugar*, lemon juice*, gelling agent: pectin.",
          },
        ],
      },
      {
        parts: [{ text: "*organic" }],
      },
    ],
    tips: "Fresh and citrusy, perfectly balancing sweet and bitter notes. Vibrant aromas meet a smooth, velvety texture.",
    weights: ["240 g", "1.2 kg"],
    shelfLife: "36 months",
  },
  {
    slug: "caponata",
    pageTitle: "Baroque Symphony Sicilian Caponata | Agrumea Farm",
    name: "Sicilian Caponata",
    heroLines: ["Sicilian", "Caponata"],
    alt: "Agrumea Farm - Sicilian Caponata",
    category: "salati",
    categoryLabel: ["Savoury"],
    categoryAriaLabel: "Savoury",
    categoryHref: "/en/dispensa#salati",
    jarImg: "/assets/en-dispensa-caponata-2/01-agrumea-farm-sicilian-caponata.webp",
    jarLabelImg: "/assets/en-dispensa-caponata-2/02-canvas.png",
    homeImg: "/assets/en-4/03-agrumea-farm-sicilian-caponata.webp",
    homeLabelImg: "/assets/en-4/13-canvas.png",
    cardImg: "/assets/shared-6/01-sicilian-caponata.webp",
    hoverBg: "#f0cfe5",
    introParagraphs: [
      {
        parts: [
          {
            text: "Rich in notes and flavors, like Baroque music: sweet and sour, and irresistible!",
          },
        ],
      },
      {
        parts: [
          { text: "Ingredients: bell peppers, eggplant, " },
          { text: "celery,", strong: true },
          {
            text: " sunflower oil, onion, carrots, green olives (olives, salt, antioxidant: ascorbic acid, acidity regulator: citric acid), sugar, capers (capers, salt), white wine vinegar ",
          },
          { text: "(contains sulfites)", strong: true },
          { text: ", sun-dried tomato (tomato, salt), black pepper." },
        ],
      },
    ],
    allergens: { text: "May contain: gluten, tree nuts, mustard, sesame, soy" },
    tips: "Perfect to open a meal or to elevate a sun-drenched buffet. Serve it over slices of rustic homemade bread, or pair it with traditional Sicilian cheeses like Ragusano DOP, matured Sicilian Pecorino, or savory ricotta salata. It also makes an exquisite accompaniment to grilled meats or fresh catch of the day. Keep away from heat sources and direct sunlight. After opening, store in the refrigerator and consume within 3-4 days.",
    weights: ["190g", "1kg", "3kg"],
    shelfLife: "36 months",
  },
  {
    slug: "pestorosso",
    pageTitle: "Iblean Red Pesto | Agrumea Farm",
    name: "Iblean Red Pesto",
    heroLines: ["Iblean", "Red Pesto"],
    alt: "Agrumea Farm - Iblean Red Pesto",
    category: "salati",
    categoryLabel: ["Savoury"],
    categoryAriaLabel: "Savoury",
    categoryHref: "/en/dispensa#salati",
    jarImg: "/assets/en-dispensa-pestorosso-2/01-agrumea-farm-iblean-red-pesto.webp",
    jarLabelImg: "/assets/en-dispensa-pestorosso-2/02-canvas.png",
    homeImg: "/assets/en-4/04-agrumea-farm-iblean-red-pesto.webp",
    homeLabelImg: "/assets/en-4/14-canvas.png",
    cardImg: "/assets/shared-6/02-iblean-red-pesto.webp",
    hoverBg: "#f8c8d0",
    introParagraphs: [
      {
        parts: [
          {
            text: "All the warmth of Sicily in a rich, enveloping pesto. The intense flavor of sun-ripened dried tomatoes blends beautifully with the aroma of fresh basil. Ideal for traditional pasta dishes, warm bruschetta, or as an accompaniment to aged cheeses.",
          },
        ],
      },
      {
        parts: [
          { text: "Ingredients: dried tomatoes (tomato, salt), " },
          { text: "peeled almonds", strong: true },
          { text: ", dried basil, sunflower seed oil, chili pepper, sugar." },
        ],
      },
    ],
    allergens: {
      text: "May contain: gluten, soy, sesame, other tree nuts, lupins, peanuts",
      strong: true,
    },
    tips: "Perfect for pairing with pasta dishes or bruschetta. Keep away from direct sunlight. Once opened, keep refrigerated and consume within 3–4 days.",
    weights: ["190g", "1 kg", "3kg"],
    shelfLife: "36 months",
  },
  {
    slug: "fregole_bacche",
    pageTitle: "Extra Strawberry and Goji Berry Jam | Agrumea Farm",
    name: "Strawberry and Goji Berry",
    heroLines: ["Strawberry and Goji Berry"],
    alt: "Extra Strawberry and Goji Berry Jam",
    category: "marmellate",
    categoryLabel: ["Marmelade", "and Jams"],
    categoryAriaLabel: "Marmelade and Jams",
    categoryHref: "/en/dispensa#marmellate",
    jarImg: "/assets/en-dispensa-fregole_bacche-2/01-extra-strawberry-and-goji-berry-.webp",
    jarLabelImg: "/assets/en-dispensa-fregole_bacche-2/02-canvas.png",
    homeImg: "/assets/en-4/05-extra-strawberry-and-goji-berry-.webp",
    homeLabelImg: "/assets/en-4/15-canvas.png",
    cardImg: "/assets/shared-6/05-strawberry-and-goji-berry.webp",
    hoverBg: "#ffc6b8",
    introParagraphs: [
      {
        parts: [
          {
            text: "With a fresh, exotic flavor. Bright ruby color and a smooth texture.",
          },
        ],
      },
      {
        parts: [
          {
            text: "Ingredients: strawberry, sugar, lemon juice, Goji berries (0.3%), gelling agent: pectin.",
          },
        ],
      },
    ],
    tips: "Delicious with fresh ricotta and creamy cheeses. Keep away from heat sources and direct sunlight. After opening, store in the refrigerator and consume within 3-4 days.",
    weights: ["240g", "1.2kg"],
    shelfLife: "36 months",
  },
  {
    slug: "smeralda",
    pageTitle: "Smeralda - Pistachio Cream | Agrumea Farm",
    name: "Pistachio Cream",
    heroLines: ["Pistachio", "Cream"],
    alt: "Agrumea Farm - Crema splamabile al pistacchio",
    category: "creme",
    categoryLabel: ["Spreadable", "Creams"],
    categoryAriaLabel: "Spreadable Creams",
    categoryHref: "/en/dispensa#creme",
    jarImg: "/assets/en-dispensa-smeralda-2/01-agrumea-farm-crema-splamabile-al.webp",
    jarLabelImg: "/assets/en-dispensa-smeralda-2/02-canvas.png",
    homeImg: "/assets/en-4/06-agrumea-farm-crema-splamabile-al.webp",
    homeLabelImg: "/assets/en-4/16-canvas.png",
    cardImg: "/assets/shared-6/06-pistachio-cream.avif",
    hoverBg: "#e6ffc7",
    introParagraphs: [
      {
        parts: [
          {
            text: "Sweetly flavored and enveloping. Bright green color, spreadable texture.",
          },
        ],
      },
      {
        parts: [
          { text: "Ingredients: sugar, vegetable oils and fats (sunflower, palm), " },
          { text: "pistachio 40%", strong: true },
          { text: ", " },
          { text: "whole milk, skimmed milk powder,", strong: true },
          { text: " " },
          { text: "whey powder", strong: true },
          { text: ", emulsifier: sunflower lecithin, flavoring." },
        ],
      },
    ],
    allergens: {
      text: "May contain: Almonds, Walnuts, Hazelnuts, Cashews.",
      strong: true,
    },
    tips: "Delicious for filling croissants, tarts or crepes. Keep away from heat sources and direct sunlight. After opening, store in the refrigerator and consume within 3-4 days.",
    weights: ["30g", "190g", "1kg", "3kg"],
    shelfLife: "18 months",
  },
  {
    slug: "gelsi_neri",
    pageTitle: "Extra Black Mulberry Jam | Agrumea Farm",
    name: "Extra Black Mulberry Jam",
    heroLines: ["Extra Black Mulberry Jam"],
    alt: "GELSI NERI",
    category: "marmellate",
    categoryLabel: ["Marmelade", "and Jams"],
    categoryAriaLabel: "Marmelade and Jams",
    categoryHref: "/en/dispensa#marmellate",
    jarImg: "/assets/en-dispensa-gelsi_neri-2/01-gelsi-neri.webp",
    jarLabelImg: "/assets/en-dispensa-gelsi_neri-2/02-canvas.png",
    homeImg: "/assets/en-4/07-gelsi-neri.webp",
    homeLabelImg: "/assets/en-4/17-canvas.png",
    cardImg: "/assets/shared-6/07-extra-black-mulberry-jam.webp",
    hoverBg: "#d7def2",
    introParagraphs: [
      {
        parts: [
          {
            text: "Intense and deep flavor. Full-bodied, enveloping texture with a brilliant deep purple color. Ingredients: Black Mulberry, sugar, lemon juice, gelling agent: pectin.",
          },
        ],
      },
    ],
    tips: "Excellent with aged pecorino and blue cheeses. Keep away from heat sources and direct sunlight. After opening, store in the refrigerator and consume within 3-4 days.",
    weights: ["240g", "1.2kg"],
    shelfLife: "36 months",
  },
  {
    slug: "cipolla",
    pageTitle: "Sweet and Sour Onion | Agrumea Farm",
    name: "Sweet and Sour Onions",
    heroLines: ["Sweet and", "Sour Onions"],
    alt: "Agrumea Farm - Sweet and Sour Onions",
    category: "salati",
    categoryLabel: ["Savoury"],
    categoryAriaLabel: "Savoury",
    categoryHref: "/en/dispensa#salati",
    jarImg: "/assets/en-dispensa-cipolla-2/01-agrumea-farm-sweet-and-sour-onio.webp",
    jarLabelImg: "/assets/en-dispensa-cipolla-2/02-canvas.png",
    homeImg: "/assets/en-4/08-agrumea-farm-sweet-and-sour-onio.webp",
    homeLabelImg: "/assets/en-4/18-canvas.png",
    cardImg: "/assets/shared-6/03-sweet-and-sour-onions.webp",
    hoverBg: "#ffe9d7",
    introParagraphs: [
      {
        parts: [
          {
            text: "Soft, fragrant, and perfectly balanced between sweet and tangy. The natural sweetness of onion meets the lively note of vinegar in a great classic of the Mediterranean tradition.",
          },
        ],
      },
      {
        parts: [
          { text: "Ingredients: onions (76%), extra virgin olive oil, " },
          { text: "pine nuts", strong: true },
          { text: ", salt, sultana raisins, balsamic vinegar, white wine vinegar " },
          { text: "(contains sulfites)", strong: true },
          { text: ", fresh mint, sugar." },
        ],
      },
    ],
    allergens: {
      text: "May contain: gluten, soy, sesame, other tree nuts, lupins, peanuts",
    },
    tips: "Ideal for pairing with cured meat and cheese boards, focaccia, pizza, and bruschetta. Keep away from direct sunlight. After opening, store in the refrigerator and consume within 3–4 days.",
    weights: ["190g", "1kg", "3kg"],
    shelfLife: "36 months",
  },
  {
    slug: "mennulata",
    pageTitle: "Almond Spread | Agrumea Farm",
    name: "Almond Spread",
    heroLines: ["Almond", "Spread"],
    alt: "Mennullata - Almond Spread",
    category: "creme",
    categoryLabel: ["Spreadable", "Creams"],
    categoryAriaLabel: "Spreadable Creams",
    categoryHref: "/en/dispensa#creme",
    jarImg: "/assets/en-dispensa-mennulata-2/01-mennullata-almond-spread.webp",
    jarLabelImg: "/assets/en-dispensa-mennulata-2/02-canvas.png",
    homeImg: "/assets/en-4/09-mennullata-almond-spread.webp",
    homeLabelImg: "/assets/en-4/19-canvas.png",
    cardImg: "/assets/shared-6/08-almond-spread.avif",
    hoverBg: "#f0d6c5",
    introParagraphs: [
      {
        parts: [
          {
            text: "Sweetly flavored and enveloping. Spreadable texture.",
          },
        ],
      },
      {
        parts: [
          { text: "Ingredients: sugar, vegetable oils and fats (sunflower, palm kernel, palm), " },
          { text: "almonds 40%", strong: true },
          { text: ", " },
          { text: "skimmed milk powder, whey powder,", strong: true },
          { text: " emulsifier: sunflower lecithin, flavoring." },
        ],
      },
    ],
    allergens: {
      text: "May contain: Pistachios, Walnuts, Hazelnuts, Cashews, and Pine Nuts.",
      strong: true,
    },
    tips: "Delicious for filling croissants, tarts or crepes. Keep away from heat sources and direct sunlight. After opening, store in the refrigerator and consume within 3-4 days.",
    weights: ["30g", "190g", "1kg", "3kg"],
    shelfLife: "18 months",
  },
  {
    slug: "pera_cannella",
    pageTitle: "Extra Pear and Cinnamon Jam | Agrumea Farm",
    name: "Pear and Cinnamon",
    heroLines: ["Pear and", "Cinnamon"],
    alt: "Extra Pear and Cinnamon Jam",
    category: "marmellate",
    categoryLabel: ["Marmelade", "and Jams"],
    categoryAriaLabel: "Marmelade and Jams",
    categoryHref: "/en/dispensa#marmellate",
    jarImg: "/assets/en-dispensa-pera_cannella-2/01-extra-pear-and-cinnamon-jam.webp",
    jarLabelImg: "/assets/en-dispensa-pera_cannella-2/02-canvas.png",
    homeImg: "/assets/en-4/10-extra-pear-and-cinnamon-jam.webp",
    homeLabelImg: "/assets/en-4/20-canvas.png",
    cardImg: "/assets/shared-6/09-pear-and-cinnamon.webp",
    hoverBg: "#f1fbbf",
    introParagraphs: [
      {
        parts: [
          {
            text: "Delicate and enveloping, the natural sweetness of the pear is balanced by the spicy warmth of cinnamon. A silky texture and a captivating aroma.",
          },
        ],
      },
      {
        parts: [
          {
            text: "Ingredients: pears, sugar, lemon juice, gelling agent: pectin, cinnamon (0.5%)",
          },
        ],
      },
    ],
    tips: "Perfect with gorgonzola and soft cheeses. Keep away from heat sources and direct sunlight. After opening, store in the refrigerator and consume within 3-4 days.",
    weights: ["240g", "1.2kg"],
    shelfLife: "36 months",
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export const OTHER_PRODUCTS_ORDER = [
  "caponata",
  "pestorosso",
  "cipolla",
  "marmellata_arancia",
  "fregole_bacche",
  "smeralda",
  "gelsi_neri",
  "mennulata",
  "pera_cannella",
  "smeraldo",
];
