import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { toast } from "sonner";
import { formatPrice, type Product } from "@/lib/shop-data";
import { useShop } from "@/lib/store";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useShop();

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
      <Link
        to="/product/$handle"
        params={{ handle: product.handle }}
        className="relative block aspect-square overflow-hidden bg-secondary"
      >
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          width={900}
          height={900}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <p className="eyebrow">{product.brand}</p>
        <Link
          to="/product/$handle"
          params={{ handle: product.handle }}
          className="display text-lg leading-snug transition-colors hover:text-sage"
        >
          {product.title}
        </Link>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Star className="size-3.5 fill-champagne text-champagne" strokeWidth={1} />
          {product.rating} <span className="opacity-60">({product.reviewCount})</span>
        </div>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {product.skinTypes.slice(0, 3).map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[10px] tracking-[0.1em] text-muted-foreground uppercase"
            >
              {t}
            </span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-sm">{formatPrice(product.price)}</span>
          <button
            onClick={() => {
              add(product);
              toast.success(`${product.title} added to bag`);
            }}
            className="rounded-full border border-primary px-4 py-2 text-[11px] tracking-[0.14em] uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Quick Add
          </button>
        </div>
      </div>
    </article>
  );
}
