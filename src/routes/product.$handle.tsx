import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { Minus, Plus, Sparkles, Star } from "lucide-react";
import { toast } from "sonner";
import { PRODUCTS, formatPrice, getProduct } from "@/lib/shop-data";
import { useShop } from "@/lib/store";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/product/$handle")({
  loader: ({ params }) => {
    const product = getProduct(params.handle);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product unavailable — LUMÉA SKIN" }, { name: "robots", content: "noindex" }] };
    }
    const { product } = loaderData;
    const title = `${product.title} — ${product.brand} | LUMÉA SKIN`;
    return {
      meta: [
        { title },
        { name: "description", content: product.short },
        { property: "og:title", content: title },
        { property: "og:description", content: product.short },
      ],
    };
  },
  component: ProductPage,
});

const REVIEWS = [
  {
    name: "Amara D.",
    rating: 5,
    text: "Three weeks in and my skin looks calmer and more even. The texture is beautiful — it disappears instantly.",
  },
  {
    name: "Noor K.",
    rating: 5,
    text: "Finally something that layers without pilling under sunscreen. It has replaced two other products for me.",
  },
  {
    name: "Elise R.",
    rating: 4,
    text: "Lovely formula and no irritation on my reactive skin. I would happily repurchase.",
  },
];

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add, setCartOpen, profile } = useShop();
  const [qty, setQty] = useState(1);

  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.concerns.some((c) => product.concerns.includes(c)),
  ).slice(0, 4);

  const profileType = profile?.skinType ?? "combination";
  const profileConcern = (profile?.concerns[0] ?? "dark-spot").toLowerCase();

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 md:py-16 lg:px-8">
      <nav className="text-xs tracking-[0.12em] text-muted-foreground uppercase">
        <Link to="/shop" className="transition-colors hover:text-foreground">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span>{product.category}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-3xl bg-secondary">
          <img
            src={product.image}
            alt={product.title}
            width={900}
            height={900}
            className="aspect-square w-full object-cover"
          />
        </div>

        <div>
          <p className="eyebrow">{product.brand}</p>
          <h1 className="mt-3 text-[clamp(2rem,4.5vw,3.2rem)] leading-tight">{product.title}</h1>
          <div className="mt-4 flex items-center gap-4">
            <span className="display text-2xl">{formatPrice(product.price)}</span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Star className="size-3.5 fill-champagne text-champagne" strokeWidth={1} />
              {product.rating} · {product.reviewCount} reviews
            </span>
          </div>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="flex h-13 items-center rounded-full border border-border">
              <button
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex size-12 items-center justify-center"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-8 text-center text-sm">{qty}</span>
              <button
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="flex size-12 items-center justify-center"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <button
              onClick={() => {
                add(product, qty);
                setCartOpen(true);
                toast.success(`${product.title} added to bag`);
              }}
              className="h-13 flex-1 rounded-full bg-primary px-8 text-xs tracking-[0.18em] text-primary-foreground uppercase transition-opacity hover:opacity-90 sm:flex-none"
            >
              Add to Cart
            </button>
          </div>

          <div className="mt-9 rounded-2xl border border-sage/30 bg-sage/8 p-6">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-sage" strokeWidth={1.5} />
              <p className="eyebrow">Why Skin Intelligence Recommended This</p>
            </div>
            <p className="mt-3 text-sm leading-relaxed">
              Recommended for your {profileType.toLowerCase()} skin and {profileConcern} concerns.
              This formula sits in the {product.step} step of your suggested routine.
            </p>
            <Link
              to="/assessment"
              className="mt-4 inline-block text-xs tracking-[0.14em] uppercase underline underline-offset-4"
            >
              Refine my profile
            </Link>
          </div>

          <dl className="mt-10 space-y-6 text-sm">
            <div>
              <dt className="eyebrow">Key Ingredients</dt>
              <dd className="mt-2 text-muted-foreground">{product.ingredients.join(" · ")}</dd>
            </div>
            <div>
              <dt className="eyebrow">Benefits</dt>
              <dd className="mt-2">
                <ul className="space-y-1.5 text-muted-foreground">
                  {product.benefits.map((b) => (
                    <li key={b}>— {b}</li>
                  ))}
                </ul>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Suitable For</dt>
              <dd className="mt-2 text-muted-foreground">{product.suitableFor}</dd>
            </div>
            <div>
              <dt className="eyebrow">How To Use</dt>
              <dd className="mt-2 text-muted-foreground">{product.howToUse}</dd>
            </div>
            <div>
              <dt className="eyebrow">Skin Concerns Addressed</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {product.concerns.map((c) => (
                  <span
                    key={c}
                    className="rounded-full border border-border px-3 py-1 text-[11px] tracking-[0.1em] uppercase"
                  >
                    {c}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="text-2xl">Reviews</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((r) => (
            <article key={r.name} className="rounded-2xl border border-border/70 bg-card p-6">
              <div className="flex gap-0.5">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-champagne text-champagne" strokeWidth={1} />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
              <p className="mt-4 text-xs tracking-[0.12em] uppercase">{r.name}</p>
            </article>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl">Pairs well with</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
