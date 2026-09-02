import { Link } from "@tanstack/react-router";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border/70 bg-secondary/50">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <p className="display text-2xl tracking-[0.3em] uppercase">Luméa</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Curated skincare, matched to your skin profile. Luméa combines a considered marketplace
            with personalized technology so choosing products stops being guesswork.
          </p>
        </div>
        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/shop" className="transition-colors hover:text-foreground">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/skin-intelligence" className="transition-colors hover:text-foreground">
                Skin Intelligence
              </Link>
            </li>
            <li>
              <Link to="/routines" className="transition-colors hover:text-foreground">
                Routines
              </Link>
            </li>
            <li>
              <Link to="/journal" className="transition-colors hover:text-foreground">
                Journal
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Brand</p>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li>
              <Link to="/about" className="transition-colors hover:text-foreground">
                About
              </Link>
            </li>
            <li>
              <Link to="/assessment" className="transition-colors hover:text-foreground">
                Skin Assessment
              </Link>
            </li>
            <li>
              <Link to="/cart" className="transition-colors hover:text-foreground">
                Cart
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/70">
        <div className="mx-auto max-w-7xl px-5 py-6 lg:px-8">
          <p className="text-xs leading-relaxed text-muted-foreground">
            Demo prototype. Luméa Skin is a fictional brand created for demonstration purposes. Skin
            Intelligence provides general skincare recommendations and is not a medical diagnosis.
            Consult a qualified healthcare professional for medical concerns.
          </p>
        </div>
      </div>
    </footer>
  );
}
