import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { PRODUCTS, type Product } from "./shop-data";
import type { SkinProfile } from "./recommendation";

/**
 * Client-side demo store.
 *
 * Cart items carry Shopify variant ids so this provider can later be backed by
 * the Shopify Cart API (cartCreate / cartLinesAdd) with the same interface.
 */

export type CartLine = { productId: string; variantId: string; quantity: number };

type ShopState = {
  lines: CartLine[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  add: (product: Product, quantity?: number) => void;
  remove: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  detailed: { product: Product; quantity: number }[];
  profile: SkinProfile | null;
  setProfile: (profile: SkinProfile | null) => void;
};

const ShopContext = createContext<ShopState | null>(null);

const CART_KEY = "lumea.cart";
const PROFILE_KEY = "lumea.profile";

export function ShopProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [profile, setProfileState] = useState<SkinProfile | null>(null);

  useEffect(() => {
    try {
      const c = localStorage.getItem(CART_KEY);
      if (c) setLines(JSON.parse(c));
      const p = localStorage.getItem(PROFILE_KEY);
      if (p) setProfileState(JSON.parse(p));
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines]);

  const setProfile = useCallback((p: SkinProfile | null) => {
    setProfileState(p);
    try {
      if (p) localStorage.setItem(PROFILE_KEY, JSON.stringify(p));
      else localStorage.removeItem(PROFILE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const add = useCallback((product: Product, quantity = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.productId === product.id);
      if (existing) {
        return prev.map((l) =>
          l.productId === product.id ? { ...l, quantity: l.quantity + quantity } : l,
        );
      }
      return [...prev, { productId: product.id, variantId: product.variantId, quantity }];
    });
  }, []);

  const remove = useCallback(
    (productId: string) => setLines((prev) => prev.filter((l) => l.productId !== productId)),
    [],
  );

  const setQuantity = useCallback((productId: string, quantity: number) => {
    setLines((prev) =>
      quantity <= 0
        ? prev.filter((l) => l.productId !== productId)
        : prev.map((l) => (l.productId === productId ? { ...l, quantity } : l)),
    );
  }, []);

  const value = useMemo<ShopState>(() => {
    const detailed = lines
      .map((l) => ({ product: PRODUCTS.find((p) => p.id === l.productId)!, quantity: l.quantity }))
      .filter((l) => Boolean(l.product));
    return {
      lines,
      cartOpen,
      setCartOpen,
      add,
      remove,
      setQuantity,
      clear: () => setLines([]),
      count: detailed.reduce((n, l) => n + l.quantity, 0),
      subtotal: detailed.reduce((n, l) => n + l.quantity * l.product.price, 0),
      detailed,
      profile,
      setProfile,
    };
  }, [lines, cartOpen, add, remove, setQuantity, profile, setProfile]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}
