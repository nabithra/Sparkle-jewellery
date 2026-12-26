export const CATEGORIES = {
  antique: "Antique Gold",
  necklace: "Diamond Necklaces",
  bangle: "Bangles",
  bridal: "Bridal",
  polki: "Polki",
  party: "Partywear",
  studs: "Studs & Sets",
} as const;

export type CategoryId = keyof typeof CATEGORIES;

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  image: string;
  blurb: string;
  type: string;
  metal: string;
  metalType: string;
  stones: string;
  sku: string;
  purity: 18 | 22;
  netWeight: number;
  grossWeight: number;
  stoneName: string;
  stoneCarat: number;
  stonePrice: number;
  makingRate: number;
  description: string;
};

export const PRODUCTS: Product[] = [
  {
    id: "emerald-pendant",
    name: "Emerald Pearl Pendant",
    category: "antique",
    image: "/images/edit/post-pendant.jpg",
    blurb: "Antique gold pendant with emerald and pearl drop",
    type: "Pendant",
    metal: "Antique gold",
    metalType: "Yellow Gold",
    stones: "Emerald and pearl",
    sku: "SP-EP-104",
    purity: 22,
    netWeight: 8.42,
    grossWeight: 9.18,
    stoneName: "EMERALD, PEARL",
    stoneCarat: 1.85,
    stonePrice: 12400,
    makingRate: 0.18,
    description:
      "An antique gold pendant finished with an emerald and a pearl drop. It is made for occasions when the jewellery should sit close and hold a quiet shine.",
  },
  {
    id: "heart-necklace",
    name: "Heart Drop Necklace",
    category: "necklace",
    image: "/images/edit/post-necklace.jpg",
    blurb: "Fine diamond necklace for occasion wear",
    type: "Necklace",
    metal: "Gold with diamonds",
    metalType: "Yellow Gold",
    stones: "Diamonds",
    sku: "SP-HN-218",
    purity: 18,
    netWeight: 14.26,
    grossWeight: 15.04,
    stoneName: "DIAMOND",
    stoneCarat: 1.42,
    stonePrice: 86500,
    makingRate: 0.18,
    description: "A fine diamond necklace with a heart drop, made for occasion wear.",
  },
  {
    id: "diamond-necklace",
    name: "Radiant Drop Necklace",
    category: "necklace",
    image: "/images/edit/necklace-story.jpg",
    blurb: "Classic diamond line with a drop pendant",
    type: "Necklace",
    metal: "Gold with diamonds",
    metalType: "Yellow Gold",
    stones: "Diamonds",
    sku: "SP-RN-226",
    purity: 18,
    netWeight: 18.54,
    grossWeight: 19.62,
    stoneName: "DIAMOND",
    stoneCarat: 2.18,
    stonePrice: 128000,
    makingRate: 0.18,
    description:
      "A classic diamond line with a drop pendant, shown on the studio bust. It is made for evenings when the neckline should stay clear and the diamonds carry the look.",
  },
  {
    id: "marquise-bangle",
    name: "Marquise Gold Bangle",
    category: "bangle",
    image: "/images/edit/gold-detail.jpg",
    blurb: "Openable gold bangle with a diamond cluster",
    type: "Bangle",
    metal: "Gold",
    metalType: "Yellow Gold",
    stones: "Diamond cluster",
    sku: "SP-MB-312",
    purity: 22,
    netWeight: 16.78,
    grossWeight: 17.24,
    stoneName: "DIAMOND",
    stoneCarat: 0.64,
    stonePrice: 28600,
    makingRate: 0.16,
    description: "An openable gold bangle with a marquise diamond cluster.",
  },
  {
    id: "diamond-bangles",
    name: "Diamond Bangles",
    category: "bangle",
    image: "/images/edit/post-bangle.jpg",
    blurb: "Pair of fine diamond bangles",
    type: "Bangles",
    metal: "Gold with diamonds",
    metalType: "Yellow Gold",
    stones: "Diamonds",
    sku: "SP-DB-308",
    purity: 18,
    netWeight: 22.46,
    grossWeight: 23.18,
    stoneName: "DIAMOND",
    stoneCarat: 1.76,
    stonePrice: 74200,
    makingRate: 0.18,
    description: "A pair of fine diamond bangles for everyday wear and occasion dressing.",
  },
  {
    id: "circle-bracelet",
    name: "Circle Link Bracelet",
    category: "bangle",
    image: "/images/edit/post-bangle-2.jpg",
    blurb: "Gold bracelet with a diamond centre",
    type: "Bracelet",
    metal: "Gold",
    metalType: "Yellow Gold",
    stones: "Diamond centre",
    sku: "SP-CB-315",
    purity: 22,
    netWeight: 12.34,
    grossWeight: 12.78,
    stoneName: "DIAMOND",
    stoneCarat: 0.38,
    stonePrice: 16800,
    makingRate: 0.16,
    description: "A gold bracelet with a diamond centre.",
  },
  {
    id: "ruby-bangles",
    name: "Ruby Bridal Bangles",
    category: "bridal",
    image: "/images/edit/post-bangle-3.jpg",
    blurb: "Gold bangles with ruby and diamond bands",
    type: "Bangles",
    metal: "Gold",
    metalType: "Yellow Gold",
    stones: "Ruby and diamond",
    sku: "SP-RB-421",
    purity: 22,
    netWeight: 26.48,
    grossWeight: 29.14,
    stoneName: "RUBY, DIAMOND",
    stoneCarat: 4.26,
    stonePrice: 38400,
    makingRate: 0.18,
    description:
      "Gold bridal bangles with ruby and diamond bands, made for the wedding day and the celebrations around it.",
  },
  {
    id: "emerald-ring",
    name: "Emerald Cut Ring",
    category: "polki",
    image: "/images/edit/gold-piece-green.jpg",
    blurb: "Statement ring in polished gold",
    type: "Ring",
    metal: "Polished gold",
    metalType: "Yellow Gold",
    stones: "Emerald cut stone",
    sku: "SP-ER-507",
    purity: 22,
    netWeight: 6.28,
    grossWeight: 7.04,
    stoneName: "EMERALD CUT STONE",
    stoneCarat: 2.15,
    stonePrice: 24600,
    makingRate: 0.18,
    description: "A statement ring in polished gold with an emerald cut stone.",
  },
  {
    id: "floral-set",
    name: "Floral Diamond Set",
    category: "party",
    image: "/images/edit/post-ring.jpg",
    blurb: "Bracelet and ring set with floral details",
    type: "Bracelet and ring set",
    metal: "Gold with diamonds",
    metalType: "Yellow Gold",
    stones: "Diamonds",
    sku: "SP-FS-612",
    purity: 18,
    netWeight: 11.76,
    grossWeight: 12.42,
    stoneName: "DIAMOND",
    stoneCarat: 1.28,
    stonePrice: 54800,
    makingRate: 0.18,
    description: "A bracelet and ring set with floral diamond details, made for partywear.",
  },
  {
    id: "polki-ring",
    name: "Polki Cocktail Ring",
    category: "polki",
    image: "/images/edit/post-ring-3.jpg",
    blurb: "Diamond polki with a deep blue centre",
    type: "Ring",
    metal: "Gold",
    metalType: "Yellow Gold",
    stones: "Diamond polki with a deep blue centre",
    sku: "SP-PR-519",
    purity: 22,
    netWeight: 7.84,
    grossWeight: 8.56,
    stoneName: "POLKI DIAMOND, BLUE STONE",
    stoneCarat: 3.42,
    stonePrice: 41200,
    makingRate: 0.18,
    description: "A cocktail ring in diamond polki with a deep blue centre.",
  },
  {
    id: "temple-studs",
    name: "Heart Drop Set",
    category: "studs",
    image: "/images/edit/post-necklace.jpg",
    blurb: "Occasion necklace for a softer evening look",
    type: "Necklace set",
    metal: "Gold with diamonds",
    metalType: "Yellow Gold",
    stones: "Diamonds",
    sku: "SP-HS-704",
    purity: 18,
    netWeight: 16.92,
    grossWeight: 17.68,
    stoneName: "DIAMOND",
    stoneCarat: 1.64,
    stonePrice: 79800,
    makingRate: 0.18,
    description: "An occasion necklace set for a softer evening look.",
  },
  {
    id: "bridal-edit",
    name: "Bridal Collection",
    category: "bridal",
    image: "/images/edit/story-bridal-diamond.jpg",
    blurb: "Bridal pieces made for the wedding day",
    type: "Bridal edit",
    metal: "Gold and diamonds",
    metalType: "Yellow Gold",
    stones: "Diamond and ruby",
    sku: "SP-BR-801",
    purity: 22,
    netWeight: 42.5,
    grossWeight: 45.2,
    stoneName: "DIAMOND, RUBY",
    stoneCarat: 6.84,
    stonePrice: 96000,
    makingRate: 0.16,
    description:
      "Bridal pieces made for the wedding day. Share the occasion and the pieces you have in mind, and the studio will confirm the final set.",
  },
];

export const FAVOURITE_IDS = [
  "emerald-ring",
  "diamond-necklace",
  "marquise-bangle",
  "emerald-pendant",
  "ruby-bangles",
  "floral-set",
] as const;

export function getProduct(id: string) {
  return PRODUCTS.find((product) => product.id === id) ?? null;
}

export function categoryLabel(category: string) {
  return CATEGORIES[category as CategoryId] || category;
}

export function productHref(id: string) {
  return `/products/${id}`;
}

export function relatedProducts(product: Product, limit = 3) {
  return PRODUCTS.filter((item) => item.id !== product.id && item.category === product.category)
    .concat(PRODUCTS.filter((item) => item.id !== product.id && item.category !== product.category))
    .slice(0, limit);
}

export function searchProducts(query: string, limit = 6) {
  const q = query.trim().toLowerCase();
  return PRODUCTS.filter(
    (item) => !q || `${item.name} ${item.blurb} ${item.category}`.toLowerCase().includes(q),
  ).slice(0, limit);
}
