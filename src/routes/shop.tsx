import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CATEGORIES, CONCERNS, PRODUCTS, SKIN_TYPES } from "@/lib/shop-data";
import type { Category, Concern, SkinType } from "@/lib/shop-data";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Skincare — LUMÉA SKIN" },
      {
        name: "description",
        content:
          "Browse a curated skincare marketplace: cleansers, serums, moisturizers, sunscreen, treatments, masks, eye and body care.",
      },
      { property: "og:title", content: "Shop Skincare — LUMÉA SKIN" },
      {
        property: "og:description",
        content: "A curated marketplace of skincare filtered by skin type and concern.",
      },
    ],
  }),
  component: Shop,
});

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-[11px] tracking-[0.12em] uppercase transition-colors ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border hover:border-primary"
      }`}
    >
      {children}
    </button>
  );
}

function Shop() {
  const [category, setCategory] = useState<Category | null>(null);
  const [skinTypes, setSkinTypes] = useState<SkinType[]>([]);
  const [concerns, setConcerns] = useState<Concern[]>([]);

  const toggle = <T,>(list: T[], set: (v: T[]) => void, value: T) =>
    set(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  const products = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          (!category || p.category === category) &&
          (skinTypes.length === 0 || skinTypes.some((t) => p.skinTypes.includes(t))) &&
          (concerns.length === 0 || concerns.some((c) => p.concerns.includes(c))),
      ),
    [category, skinTypes, concerns],
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:py-20 lg:px-8">
      <p className="eyebrow">The Marketplace</p>
      <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.6rem)]">Shop Skincare</h1>
      <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
        Considered formulas from independent skincare houses, organised by what your skin actually
        needs.
      </p>

      <div className="mt-10 flex flex-wrap gap-2">
        <Chip active={category === null} onClick={() => setCategory(null)}>
          All
        </Chip>
        {CATEGORIES.map((c) => (
          <Chip key={c} active={category === c} onClick={() => setCategory(c)}>
            {c}
          </Chip>
        ))}
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-[16rem_1fr]">
        <aside className="space-y-8">
          <div>
            <p className="eyebrow">Skin Type</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {SKIN_TYPES.map((t) => (
                <Chip
                  key={t}
                  active={skinTypes.includes(t)}
                  onClick={() => toggle(skinTypes, setSkinTypes, t)}
                >
                  {t}
                </Chip>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">Concern</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {CONCERNS.map((c) => (
                <Chip
                  key={c}
                  active={concerns.includes(c)}
                  onClick={() => toggle(concerns, setConcerns, c)}
                >
                  {c}
                </Chip>
              ))}
            </div>
          </div>
          {(skinTypes.length > 0 || concerns.length > 0 || category) && (
            <button
              onClick={() => {
                setSkinTypes([]);
                setConcerns([]);
                setCategory(null);
              }}
              className="text-xs tracking-[0.14em] text-muted-foreground uppercase underline underline-offset-4"
            >
              Clear filters
            </button>
          )}
        </aside>

        <div>
          <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
            {products.length} product{products.length === 1 ? "" : "s"}
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {products.length === 0 && (
            <p className="mt-16 text-center text-sm text-muted-foreground">
              No products match those filters yet.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
