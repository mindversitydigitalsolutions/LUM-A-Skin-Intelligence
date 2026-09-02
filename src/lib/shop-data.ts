import cleanserImg from "@/assets/product-cleanser.jpg";
import serumImg from "@/assets/product-serum.jpg";
import moisturizerImg from "@/assets/product-moisturizer.jpg";
import spfImg from "@/assets/product-spf.jpg";
import treatmentImg from "@/assets/product-treatment.jpg";
import maskImg from "@/assets/product-mask.jpg";
import eyeImg from "@/assets/product-eye.jpg";
import bodyImg from "@/assets/product-body.jpg";

/**
 * Demo catalogue.
 *
 * Shopify-ready shape: every product mirrors a Shopify product
 * (handle, title, vendor, price, tags, variantId) so this module can later be
 * swapped for a Storefront API client without touching the UI layer.
 */
export type Category =
  | "Cleansers"
  | "Serums"
  | "Moisturizers"
  | "Sunscreen"
  | "Treatments"
  | "Masks"
  | "Eye Care"
  | "Body Care";

export const CATEGORIES: Category[] = [
  "Cleansers",
  "Serums",
  "Moisturizers",
  "Sunscreen",
  "Treatments",
  "Masks",
  "Eye Care",
  "Body Care",
];

export const SKIN_TYPES = ["Dry", "Oily", "Combination", "Normal", "Sensitive"] as const;
export const CONCERNS = [
  "Acne",
  "Dark Spots",
  "Fine Lines",
  "Hydration",
  "Texture",
  "Redness",
] as const;

export type SkinType = (typeof SKIN_TYPES)[number];
export type Concern = (typeof CONCERNS)[number];

export type Product = {
  id: string;
  handle: string;
  variantId: string;
  title: string;
  brand: string;
  category: Category;
  price: number;
  currency: "USD";
  rating: number;
  reviewCount: number;
  image: string;
  short: string;
  description: string;
  ingredients: string[];
  benefits: string[];
  suitableFor: string;
  howToUse: string;
  skinTypes: SkinType[];
  concerns: Concern[];
  step: "cleanse" | "treat" | "hydrate" | "protect" | "weekly" | "eyes" | "body";
};

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    handle: "gentle-foaming-cleanser",
    variantId: "gid://shopify/ProductVariant/1001",
    title: "Gentle Foaming Cleanser",
    brand: "Maison Dermé",
    category: "Cleansers",
    price: 28,
    currency: "USD",
    rating: 4.8,
    reviewCount: 412,
    image: cleanserImg,
    short: "A soft, non-stripping daily cleanse for balanced skin.",
    description:
      "A low-foam gel cleanser that lifts excess oil and sunscreen without leaving skin tight. Formulated with a mild amino-acid surfactant blend and a touch of glycerin for comfort.",
    ingredients: ["Amino-acid surfactants", "Glycerin", "Panthenol", "Green tea extract"],
    benefits: ["Removes excess oil", "Maintains barrier comfort", "Preps skin for treatments"],
    suitableFor: "All skin types, including sensitive skin.",
    howToUse: "Massage a coin-sized amount onto damp skin morning and evening, then rinse.",
    skinTypes: ["Dry", "Oily", "Combination", "Normal", "Sensitive"],
    concerns: ["Acne", "Texture"],
    step: "cleanse",
  },
  {
    id: "p2",
    handle: "brightening-vitamin-c-serum",
    variantId: "gid://shopify/ProductVariant/1002",
    title: "Brightening Vitamin C Serum",
    brand: "Aurelle Labs",
    category: "Serums",
    price: 62,
    currency: "USD",
    rating: 4.7,
    reviewCount: 908,
    image: serumImg,
    short: "A stabilised 12% vitamin C serum for a more even-looking tone.",
    description:
      "A lightweight, fast-absorbing morning serum combining stabilised vitamin C with ferulic acid to help visibly soften the look of dark spots and add radiance.",
    ingredients: ["12% Ascorbyl glucoside", "Ferulic acid", "Vitamin E", "Squalane"],
    benefits: ["Visibly brightens", "Softens the look of dark spots", "Antioxidant support"],
    suitableFor: "Combination, oily and normal skin. Patch test if very sensitive.",
    howToUse: "Apply 3–4 drops in the morning after cleansing, before moisturiser and SPF.",
    skinTypes: ["Oily", "Combination", "Normal", "Dry"],
    concerns: ["Dark Spots", "Fine Lines", "Texture"],
    step: "treat",
  },
  {
    id: "p3",
    handle: "lightweight-hydrating-moisturizer",
    variantId: "gid://shopify/ProductVariant/1003",
    title: "Lightweight Hydrating Moisturizer",
    brand: "Maison Dermé",
    category: "Moisturizers",
    price: 44,
    currency: "USD",
    rating: 4.9,
    reviewCount: 1204,
    image: moisturizerImg,
    short: "Weightless gel-cream hydration that never feels heavy.",
    description:
      "A gel-cream that layers beautifully under sunscreen and makeup. Hyaluronic acid draws in water while a light lipid blend keeps it there.",
    ingredients: ["Hyaluronic acid", "Glycerin", "Squalane", "Ceramide NP"],
    benefits: ["24h lightweight hydration", "Non-greasy finish", "Layers under SPF"],
    suitableFor: "Combination, oily and normal skin.",
    howToUse: "Smooth over face and neck morning and evening after serums.",
    skinTypes: ["Oily", "Combination", "Normal"],
    concerns: ["Hydration", "Texture"],
    step: "hydrate",
  },
  {
    id: "p4",
    handle: "daily-spf-50-fluid",
    variantId: "gid://shopify/ProductVariant/1004",
    title: "Daily SPF 50 Fluid",
    brand: "Solane",
    category: "Sunscreen",
    price: 38,
    currency: "USD",
    rating: 4.8,
    reviewCount: 762,
    image: spfImg,
    short: "An invisible broad-spectrum finish with zero white cast.",
    description:
      "A silky daily sunscreen fluid that disappears into skin. Broad-spectrum SPF 50 protection in a texture light enough for everyday wear.",
    ingredients: ["Broad-spectrum UV filters", "Niacinamide", "Vitamin E", "Glycerin"],
    benefits: ["Broad-spectrum SPF 50", "No white cast", "Comfortable daily texture"],
    suitableFor: "All skin types.",
    howToUse: "Apply generously as the final morning step. Reapply through the day as needed.",
    skinTypes: ["Dry", "Oily", "Combination", "Normal", "Sensitive"],
    concerns: ["Dark Spots", "Fine Lines"],
    step: "protect",
  },
  {
    id: "p5",
    handle: "niacinamide-clarity-treatment",
    variantId: "gid://shopify/ProductVariant/1005",
    title: "Niacinamide Clarity Treatment",
    brand: "Aurelle Labs",
    category: "Treatments",
    price: 34,
    currency: "USD",
    rating: 4.6,
    reviewCount: 531,
    image: treatmentImg,
    short: "10% niacinamide + zinc for congested, uneven-looking skin.",
    description:
      "An evening treatment for skin prone to breakouts and visible pores. Niacinamide and zinc PCA help balance the look of oil while supporting a calmer complexion.",
    ingredients: ["10% Niacinamide", "Zinc PCA", "Panthenol", "Allantoin"],
    benefits: ["Balances visible shine", "Refines the look of pores", "Calming finish"],
    suitableFor: "Oily and combination skin, including breakout-prone skin.",
    howToUse: "Apply a few drops in the evening after cleansing, before moisturiser.",
    skinTypes: ["Oily", "Combination", "Normal"],
    concerns: ["Acne", "Texture", "Dark Spots"],
    step: "treat",
  },
  {
    id: "p6",
    handle: "barrier-repair-moisturizer",
    variantId: "gid://shopify/ProductVariant/1006",
    title: "Barrier Repair Moisturizer",
    brand: "Verdelle",
    category: "Moisturizers",
    price: 52,
    currency: "USD",
    rating: 4.9,
    reviewCount: 986,
    image: moisturizerImg,
    short: "A ceramide-rich night cream for comfortable, cushioned skin.",
    description:
      "A rich but breathable overnight cream with a ceramide and fatty-acid complex to help skin feel resilient by morning.",
    ingredients: ["Ceramide complex", "Cholesterol", "Shea butter", "Oat extract"],
    benefits: ["Supports the skin barrier", "Overnight comfort", "Soothes tightness"],
    suitableFor: "Dry, sensitive and combination skin.",
    howToUse: "Apply as the final evening step over serums and treatments.",
    skinTypes: ["Dry", "Sensitive", "Combination", "Normal"],
    concerns: ["Hydration", "Redness", "Fine Lines"],
    step: "hydrate",
  },
  {
    id: "p7",
    handle: "calming-cream-cleanser",
    variantId: "gid://shopify/ProductVariant/1007",
    title: "Calming Cream Cleanser",
    brand: "Verdelle",
    category: "Cleansers",
    price: 30,
    currency: "USD",
    rating: 4.7,
    reviewCount: 288,
    image: cleanserImg,
    short: "A milky cleanse for reactive, easily-flushed skin.",
    description:
      "A cushioning cream cleanser that removes the day without disturbing a delicate barrier. Fragrance-free and beautifully gentle.",
    ingredients: ["Oat kernel extract", "Bisabolol", "Glycerin", "Squalane"],
    benefits: ["Soothes visible redness", "Fragrance-free", "Never stripping"],
    suitableFor: "Dry and sensitive skin.",
    howToUse: "Massage onto dry or damp skin, then rinse or remove with a soft cloth.",
    skinTypes: ["Dry", "Sensitive", "Normal"],
    concerns: ["Redness", "Hydration"],
    step: "cleanse",
  },
  {
    id: "p8",
    handle: "retinal-renewal-night-serum",
    variantId: "gid://shopify/ProductVariant/1008",
    title: "Retinal Renewal Night Serum",
    brand: "Aurelle Labs",
    category: "Serums",
    price: 78,
    currency: "USD",
    rating: 4.6,
    reviewCount: 344,
    image: serumImg,
    short: "Encapsulated retinal for smoother-looking texture over time.",
    description:
      "A gradual-release retinal serum buffered with peptides and squalane, designed to be gentle enough to build into an evening routine.",
    ingredients: ["Encapsulated retinal", "Peptide blend", "Squalane", "Panthenol"],
    benefits: ["Smoother-looking texture", "Softens fine lines", "Buffered formula"],
    suitableFor: "Normal, combination and oily skin. Introduce slowly.",
    howToUse: "Start twice weekly in the evening, building up as tolerated. Always wear SPF.",
    skinTypes: ["Normal", "Combination", "Oily"],
    concerns: ["Fine Lines", "Texture", "Dark Spots"],
    step: "treat",
  },
  {
    id: "p9",
    handle: "clarifying-clay-mask",
    variantId: "gid://shopify/ProductVariant/1009",
    title: "Clarifying Clay Mask",
    brand: "Solane",
    category: "Masks",
    price: 40,
    currency: "USD",
    rating: 4.5,
    reviewCount: 219,
    image: maskImg,
    short: "A weekly reset for congested T-zones.",
    description:
      "Kaolin and green clay draw out excess oil while glycerin and aloe keep the finish comfortable rather than tight.",
    ingredients: ["Kaolin clay", "French green clay", "Aloe", "Glycerin"],
    benefits: ["Absorbs excess oil", "Refines the look of pores", "Weekly reset"],
    suitableFor: "Oily and combination skin.",
    howToUse: "Apply a thin layer once or twice weekly for 10 minutes, then rinse.",
    skinTypes: ["Oily", "Combination"],
    concerns: ["Acne", "Texture"],
    step: "weekly",
  },
  {
    id: "p10",
    handle: "hydrating-overnight-mask",
    variantId: "gid://shopify/ProductVariant/1010",
    title: "Hydrating Overnight Mask",
    brand: "Maison Dermé",
    category: "Masks",
    price: 46,
    currency: "USD",
    rating: 4.8,
    reviewCount: 402,
    image: maskImg,
    short: "A weekly sleeping mask for dewy, rested-looking skin.",
    description:
      "A jelly-textured overnight mask layered with humectants and a light occlusive veil to hold moisture until morning.",
    ingredients: ["Polyglutamic acid", "Hyaluronic acid", "Beta-glucan", "Squalane"],
    benefits: ["Deep overnight hydration", "Plumper-looking skin", "Soothing finish"],
    suitableFor: "Dry, dehydrated and sensitive skin.",
    howToUse: "Apply a generous layer as the last evening step, once or twice weekly.",
    skinTypes: ["Dry", "Sensitive", "Normal", "Combination"],
    concerns: ["Hydration", "Fine Lines"],
    step: "weekly",
  },
  {
    id: "p11",
    handle: "peptide-eye-contour-cream",
    variantId: "gid://shopify/ProductVariant/1011",
    title: "Peptide Eye Contour Cream",
    brand: "Verdelle",
    category: "Eye Care",
    price: 56,
    currency: "USD",
    rating: 4.6,
    reviewCount: 176,
    image: eyeImg,
    short: "A cushioned peptide cream for the eye area.",
    description:
      "A lightweight cream with caffeine and peptides for a smoother, more rested-looking eye contour.",
    ingredients: ["Caffeine", "Peptide complex", "Ceramides", "Vitamin E"],
    benefits: ["Fresher-looking eyes", "Softens fine lines", "Comfortable under makeup"],
    suitableFor: "All skin types.",
    howToUse: "Tap a rice-grain amount around each eye morning and evening.",
    skinTypes: ["Dry", "Normal", "Combination", "Sensitive"],
    concerns: ["Fine Lines", "Hydration"],
    step: "eyes",
  },
  {
    id: "p12",
    handle: "smoothing-body-serum",
    variantId: "gid://shopify/ProductVariant/1012",
    title: "Smoothing Body Serum",
    brand: "Solane",
    category: "Body Care",
    price: 42,
    currency: "USD",
    rating: 4.7,
    reviewCount: 254,
    image: bodyImg,
    short: "A silky lactic-acid body serum for softer-feeling skin.",
    description:
      "A fast-absorbing body treatment with lactic acid and urea to help smooth rough-feeling areas over time.",
    ingredients: ["Lactic acid", "Urea", "Niacinamide", "Shea"],
    benefits: ["Smoother-feeling skin", "Lightweight finish", "Everyday comfort"],
    suitableFor: "All skin types, body only.",
    howToUse: "Massage over clean, dry skin in the evening. Wear SPF on exposed areas.",
    skinTypes: ["Dry", "Normal", "Combination", "Oily"],
    concerns: ["Texture", "Hydration"],
    step: "body",
  },
];

export const getProduct = (handle: string) => PRODUCTS.find((p) => p.handle === handle);

export const formatPrice = (amount: number, currency = "USD") =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(
    amount,
  );

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "build-a-simple-routine",
    title: "How to Build a Simple Skincare Routine",
    excerpt:
      "Four steps are usually enough. Here is how to choose them, and the order that makes them work together.",
    category: "Routines",
    readTime: "5 min read",
  },
  {
    slug: "understanding-your-skin-type",
    title: "Understanding Your Skin Type",
    excerpt:
      "Dry, oily, combination or simply dehydrated? A practical way to read what your skin is telling you.",
    category: "Basics",
    readTime: "6 min read",
  },
  {
    slug: "hydration-vs-moisture",
    title: "Hydration vs. Moisture: What's the Difference?",
    excerpt:
      "Water and oil do different jobs. Knowing which one your skin is missing changes what you buy.",
    category: "Ingredients",
    readTime: "4 min read",
  },
  {
    slug: "how-to-choose-a-serum",
    title: "How to Choose a Serum",
    excerpt:
      "Serums are where a routine becomes personal. A guide to matching actives to your concerns.",
    category: "Ingredients",
    readTime: "7 min read",
  },
];
