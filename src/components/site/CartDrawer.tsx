import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { toast } from "sonner";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { PRODUCTS, formatPrice } from "@/lib/shop-data";
import { useShop } from "@/lib/store";

export function CartDrawer() {
  const { cartOpen, setCartOpen, detailed, subtotal, setQuantity, remove, add } = useShop();
  const inCart = new Set(detailed.map((l) => l.product.id));
  const recommended = PRODUCTS.filter((p) => !inCart.has(p.id)).slice(0, 2);

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent side="right" className="flex w-full flex-col bg-background p-0 sm:max-w-md">
        <div className="border-b border-border px-6 py-5">
          <SheetTitle className="display text-xl">Your Bag</SheetTitle>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {detailed.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
              <p className="text-sm text-muted-foreground">Your bag is empty.</p>
              <Link
                to="/shop"
                onClick={() => setCartOpen(false)}
                className="rounded-full border border-primary px-6 py-3 text-[11px] tracking-[0.14em] uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Shop Skincare
              </Link>
            </div>
          ) : (
            <ul className="space-y-5">
              {detailed.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-4">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    width={900}
                    height={900}
                    className="size-20 rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <p className="eyebrow">{product.brand}</p>
                    <p className="display text-base leading-tight">{product.title}</p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center rounded-full border border-border">
                        <button
                          aria-label="Decrease quantity"
                          onClick={() => setQuantity(product.id, quantity - 1)}
                          className="flex size-8 items-center justify-center"
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm">{quantity}</span>
                        <button
                          aria-label="Increase quantity"
                          onClick={() => setQuantity(product.id, quantity + 1)}
                          className="flex size-8 items-center justify-center"
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <span className="text-sm">{formatPrice(product.price * quantity)}</span>
                      <button
                        aria-label={`Remove ${product.title}`}
                        onClick={() => remove(product.id)}
                        className="ml-auto text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <X className="size-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {detailed.length > 0 && (
            <div className="mt-10">
              <p className="eyebrow">You may also like</p>
              <ul className="mt-4 space-y-3">
                {recommended.map((p) => (
                  <li key={p.id} className="flex items-center gap-3 rounded-xl bg-secondary/60 p-3">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      width={900}
                      height={900}
                      className="size-12 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm">{p.title}</p>
                      <p className="text-xs text-muted-foreground">{formatPrice(p.price)}</p>
                    </div>
                    <button
                      onClick={() => {
                        add(p);
                        toast.success(`${p.title} added to bag`);
                      }}
                      className="rounded-full border border-primary px-3 py-1.5 text-[10px] tracking-[0.12em] uppercase"
                    >
                      Add
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="border-t border-border px-6 py-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="display text-xl">{formatPrice(subtotal)}</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Shipping and taxes calculated at checkout.
          </p>
          <button
            disabled={detailed.length === 0}
            onClick={() => toast("Demo checkout — this would open Shopify Checkout.")}
            className="mt-4 h-12 w-full rounded-full bg-primary text-xs tracking-[0.18em] text-primary-foreground uppercase transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            Checkout
          </button>
          <Link
            to="/cart"
            onClick={() => setCartOpen(false)}
            className="mt-3 block text-center text-xs tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-foreground"
          >
            View full bag
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
