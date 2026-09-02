import { PRODUCTS, type Concern, type Product, type SkinType } from "./shop-data";

/**
 * Demo recommendation engine.
 *
 * Deterministic, rules-based scoring over the local catalogue. In a future
 * version this module is the single seam to replace with a hosted AI
 * recommendation service — the UI only consumes `buildProfile`.
 */

export type Answers = {
  skinType: string;
  concerns: string[];
  sensitivity: string;
  experience: string;
  goal: string;
  routineLength: string;
};

export type SkinProfile = {
  answers: Answers;
  skinType: SkinType;
  headline: string;
  summary: string;
  concerns: Concern[];
  sensitivity: "Low" | "Moderate" | "High";
  morning: Product[];
  evening: Product[];
  weekly: Product[];
  stepCount: number;
};

const CONCERN_MAP: Record<string, Concern> = {
  "Acne & Breakouts": "Acne",
  "Dark Spots": "Dark Spots",
  "Fine Lines": "Fine Lines",
  Dryness: "Hydration",
  Redness: "Redness",
  "Uneven Texture": "Texture",
  Dullness: "Dark Spots",
};

const SKIN_TYPE_MAP: Record<string, SkinType> = {
  Dry: "Dry",
  Oily: "Oily",
  Combination: "Combination",
  Normal: "Normal",
  "Not sure": "Combination",
};

const SUMMARIES: Record<SkinType, string> = {
  Dry: "Your skin appears to benefit from richer hydration, barrier-supporting lipids and very gentle cleansing.",
  Oily: "Your skin appears to benefit from lightweight textures, balancing ingredients and non-greasy daily protection.",
  Combination:
    "Your skin appears to benefit from lightweight hydration, gentle balancing ingredients and targeted treatments.",
  Normal:
    "Your skin appears to benefit from a steady, maintenance-focused routine with one targeted treatment.",
  Sensitive:
    "Your skin appears to benefit from fragrance-free formulas, soothing ingredients and a slow, minimal routine.",
};

function score(product: Product, skinType: SkinType, concerns: Concern[], sensitive: boolean) {
  let s = 0;
  if (product.skinTypes.includes(skinType)) s += 3;
  s += product.concerns.filter((c) => concerns.includes(c)).length * 2;
  if (sensitive && product.skinTypes.includes("Sensitive")) s += 2;
  if (sensitive && product.title.includes("Retinal")) s -= 4;
  s += product.rating / 10;
  return s;
}

function pick(
  step: Product["step"],
  skinType: SkinType,
  concerns: Concern[],
  sensitive: boolean,
  exclude: Product[] = [],
): Product {
  return PRODUCTS.filter((p) => p.step === step && !exclude.includes(p)).sort(
    (a, b) => score(b, skinType, concerns, sensitive) - score(a, skinType, concerns, sensitive),
  )[0] as Product;
}

export function buildProfile(answers: Answers): SkinProfile {
  const skinType = SKIN_TYPE_MAP[answers.skinType] ?? "Combination";
  const sensitivity =
    answers.sensitivity === "Very sensitive"
      ? "High"
      : answers.sensitivity === "Not sensitive"
        ? "Low"
        : "Moderate";
  const sensitive = sensitivity !== "Low";
  const concerns = Array.from(
    new Set(answers.concerns.map((c) => CONCERN_MAP[c]).filter(Boolean)),
  ) as Concern[];
  if (concerns.length === 0) concerns.push("Hydration");

  const cleanser = pick("cleanse", skinType, concerns, sensitive);
  const treatAm = pick("treat", skinType, concerns, sensitive);
  const treatPm = pick("treat", skinType, concerns, sensitive, [treatAm]) ?? treatAm;
  const hydrateAm = pick("hydrate", skinType, concerns, sensitive);
  const hydratePm = pick("hydrate", skinType, concerns, sensitive, [hydrateAm]) ?? hydrateAm;
  const spf = pick("protect", skinType, concerns, sensitive);
  const weekly = pick("weekly", skinType, concerns, sensitive);
  const eyes = pick("eyes", skinType, concerns, sensitive);

  const short = answers.routineLength === "2–3 steps";
  const long = answers.routineLength === "6+ steps";

  const morning = short
    ? [cleanser, hydrateAm, spf]
    : [cleanser, treatAm, hydrateAm, spf].filter(Boolean);
  const evening = short
    ? [cleanser, hydratePm]
    : [cleanser, treatPm, hydratePm, ...(long ? [eyes] : [])].filter(Boolean);

  return {
    answers,
    skinType,
    headline: `${skinType} Skin`,
    summary: SUMMARIES[skinType],
    concerns,
    sensitivity,
    morning,
    evening,
    weekly: [weekly].filter(Boolean),
    stepCount: Math.max(morning.length, evening.length),
  };
}

export const DEMO_PROFILE = buildProfile({
  skinType: "Combination",
  concerns: ["Acne & Breakouts", "Uneven Texture", "Dark Spots"],
  sensitivity: "Occasionally sensitive",
  experience: "I have a simple routine",
  goal: "Clearer skin",
  routineLength: "4–5 steps",
});
