import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, User } from "lucide-react";
import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useShop } from "@/lib/store";

const NAV = [
  { to: "/shop", label: "Shop" },
  { to: "/skin-intelligence", label: "Skin Intelligence" },
  { to: "/routines", label: "Routines" },
  { to: "/about", label: "About" },
  { to: "/journal", label: "Journal" },
] as const;

export function Header() {
  const { count, setCartOpen } = useShop();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:h-20 lg:px-8">
        <div className="flex items-center gap-2 lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-secondary"
            >
              <Menu className="size-5" strokeWidth={1.4} />
            </SheetTrigger>
            <SheetContent side="left" className="w-[86%] max-w-sm bg-background p-0">
              <nav className="flex flex-col gap-1 px-6 pt-16">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className="display border-b border-border/60 py-4 text-2xl transition-colors hover:text-sage"
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  to="/assessment"
                  onClick={() => setOpen(false)}
                  className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-xs tracking-[0.18em] text-primary-foreground uppercase"
                >
                  Start Skin Assessment
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        <Link to="/" className="group flex items-baseline gap-2 lg:flex-1">
          <span className="display text-xl tracking-[0.3em] uppercase md:text-2xl">Luméa</span>
          <span className="eyebrow hidden sm:inline">Skin</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeProps={{ className: "text-foreground" }}
              className="relative text-[0.8rem] tracking-[0.12em] text-muted-foreground uppercase transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-sage after:transition-all after:duration-300 hover:text-foreground hover:after:w-full"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end gap-1">
          <button
            aria-label="Search"
            className="hidden size-11 items-center justify-center rounded-full transition-colors hover:bg-secondary sm:inline-flex"
          >
            <Search className="size-[18px]" strokeWidth={1.4} />
          </button>
          <button
            aria-label="Account"
            className="hidden size-11 items-center justify-center rounded-full transition-colors hover:bg-secondary sm:inline-flex"
          >
            <User className="size-[18px]" strokeWidth={1.4} />
          </button>
          <button
            aria-label="Open cart"
            onClick={() => setCartOpen(true)}
            className="relative inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-secondary"
          >
            <ShoppingBag className="size-[18px]" strokeWidth={1.4} />
            {count > 0 && (
              <span className="absolute top-1.5 right-1 flex size-4 items-center justify-center rounded-full bg-sage text-[10px] text-sage-foreground">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
