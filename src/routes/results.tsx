import { createFileRoute, Link } from "@tanstack/react-router";
import { Moon, ShoppingBag, Sparkles, Sun } from "lucide-react";
import { toast } from "sonner";
import { DEMO_PROFILE } from "@/lib/recommendation";
import { formatPrice, type Product } from "@/lib/shop-data";
import { useShop } from "@/lib/store";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: "Your Skin Profile — LUMÉA SKIN" },
      {
        name: "description",
        content:
          "View your personalized LUMÉA Skin Profile and tailored morning and evening skincare routine.",
      },
      { property: "og:title", content: "Your Skin Profile — LUMÉA SKIN" },
      {
        property: "og:description",
        content: "Your personalized skincare profile and recommended morning and evening routine.",
      },
    ],
  }),
  component: ResultsPage,
});

function RoutineStepCard({
  product,
  index,
  onAdd,
}: {
  product: Product;
  index: number;
  onAdd: (p: Product) => void;
}) {
  return (
    <article className="flex flex-col gap-5 rounded-2xl border border-border/70 bg-card p-5 sm:flex-row sm:items-center">
      <img
        src={product.image}
        alt={product.title}
        loading="lazy"
        width={900}
        height={900}
        className="size-24 shrink-0 rounded-xl object-cover sm:size-28"
      />
      <div className="min-w-0 flex-1">
        <p className="eyebrow">
          Step 0{index + 1} · {product.brand}
        </p>
        <h3 className="mt-1 text-xl leading-snug">{product.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{product.short}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium">{formatPrice(product.price)}</span>
          <Link
            to="/product/$handle"
            params={{ handle: product.handle }}
            className="rounded-full border border-border px-4 py-2 text-[11px] tracking-[0.14em] uppercase transition-colors hover:border-primary"
          >
            View Product
          </Link>
          <button
            onClick={() => onAdd(product)}
            className="rounded-full bg-primary px-4 py-2 text-[11px] tracking-[0.14em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
          >
            Add to Routine
          </button>
        </div>
      </div>
    </article>
  );
}

function ResultsPage() {
  const { profile, add, setCartOpen } = useShop();
  const active = profile ?? DEMO_PROFILE;

  const uniqueRoutineProducts = Array.from(
    new Map([...active.morning, ...active.evening].map((p) => [p.id, p])).values(),
  );
  const routineTotal = uniqueRoutineProducts.reduce((sum, p) => sum + p.price, 0);

  const handleAddSingle = (p: Product) => {
    add(p);
    toast.success(`${p.title} added to bag`);
  };

  const handleShopRoutine = () => {
    uniqueRoutineProducts.forEach((p) => add(p));
    setCartOpen(true);
    toast.success(`${uniqueRoutineProducts.length} routine products added to bag`);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 md:py-20 lg:px-8">
      <section className="rounded-3xl border border-border bg-secondary/45 p-8 md:p-12">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-sage" strokeWidth={1.5} />
              <p className="eyebrow">Your Skin Profile</p>
            </div>
            <h1 className="mt-3 text-[clamp(2.2rem,5vw,3.6rem)] leading-tight">
              {active.headline}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              {active.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={handleShopRoutine}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-7 text-xs tracking-[0.18em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
              >
                <ShoppingBag className="size-4" strokeWidth={1.5} />
                Shop My Personalized Routine ({formatPrice(routineTotal)})
              </button>
              <Link
                to="/assessment"
                className="inline-flex h-12 items-center rounded-full border border-border bg-background px-6 text-xs tracking-[0.16em] uppercase transition-colors hover:border-primary"
              >
                Retake Assessment
              </Link>
            </div>
          </div>

          <div className="grid gap-4 rounded-2xl border border-border bg-card p-6 sm:grid-cols-2">
            <div>
              <p className="eyebrow">Primary Concerns</p>
              <ul className="mt-3 space-y-2 text-sm">
                {active.concerns.map((c) => (
                  <li key={c} className="flex items-center gap-2">
                    <span className="size-1.5 rounded-full bg-sage" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow">Skin Sensitivity</p>
              <p className="display mt-3 text-2xl">{active.sensitivity}</p>
              <p className="eyebrow mt-5">Routine Length</p>
              <p className="display mt-1 text-2xl">{active.stepCount} steps</p>
            </div>
          </div>
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          Skin Intelligence provides general skincare recommendations and is not a medical
          diagnosis. Consult a qualified healthcare professional for medical concerns.
        </p>
      </section>

      <section className="mt-16">
        <p className="eyebrow">Personalized Plan</p>
        <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)]">Your Recommended Routine</h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-2.5 border-b border-border pb-4">
              <Sun className="size-4 text-sage" strokeWidth={1.5} />
              <p className="eyebrow">Morning</p>
            </div>
            <div className="mt-5 space-y-4">
              {active.morning.map((product, i) => (
                <RoutineStepCard
                  key={`am-${product.id}`}
                  product={product}
                  index={i}
                  onAdd={handleAddSingle}
                />
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2.5 border-b border-border pb-4">
              <Moon className="size-4 text-sage" strokeWidth={1.5} />
              <p className="eyebrow">Evening</p>
            </div>
            <div className="mt-5 space-y-4">
              {active.evening.map((product, i) => (
                <RoutineStepCard
                  key={`pm-${product.id}`}
                  product={product}
                  index={i}
                  onAdd={handleAddSingle}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 rounded-3xl border border-border bg-card p-8 text-center sm:flex-row sm:text-left">
          <div>
            <p className="eyebrow">Complete Your Regimen</p>
            <p className="display mt-1 text-2xl">
              {uniqueRoutineProducts.length} curated formulas · {formatPrice(routineTotal)}
            </p>
          </div>
          <button
            onClick={handleShopRoutine}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-sage px-8 text-xs tracking-[0.18em] text-sage-foreground uppercase transition-opacity hover:opacity-90"
          >
            Shop My Personalized Routine
          </button>
        </div>
      </section>
    </div>
  );
}