import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Leaf, RefreshCw, Sparkles, Wand2 } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import editorialImg from "@/assets/editorial.jpg";
import { PRODUCTS } from "@/lib/shop-data";
import { ProductCard } from "@/components/site/ProductCard";
import { ProfilePreviewCard } from "@/components/site/ProfilePreviewCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LUMÉA SKIN — Skincare, Personalized to Your Skin" },
      {
        name: "description",
        content:
          "Discover skincare products and routines designed around your unique skin profile, guided by LUMÉA Skin Intelligence.",
      },
      { property: "og:title", content: "LUMÉA SKIN — Skincare, Personalized to Your Skin" },
      {
        property: "og:description",
        content: "Products and routines designed around your unique skin profile.",
      },
    ],
  }),
  component: Index,
});

const PILLARS = [
  {
    icon: Sparkles,
    title: "Personalized",
    copy: "AI-powered skincare recommendations based on your individual skin profile.",
  },
  {
    icon: Leaf,
    title: "Curated",
    copy: "Discover carefully selected products for different skin types and concerns.",
  },
  {
    icon: Wand2,
    title: "Simple",
    copy: "Build a skincare routine without the guesswork.",
  },
  {
    icon: RefreshCw,
    title: "Always Evolving",
    copy: "Refine your routine as your skin changes.",
  },
];

function Index() {
  const featured = PRODUCTS.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-secondary/40">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="fade-up">
            <p className="eyebrow">Skin Intelligence · Curated Skincare</p>
            <h1 className="mt-5 text-[clamp(2.6rem,6vw,4.6rem)] leading-[1.05]">
              Skincare, Personalized to Your Skin.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Discover products and routines designed around your unique skin profile.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/assessment"
                className="group inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-xs tracking-[0.18em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
              >
                Discover Your Skin Profile
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/shop"
                className="inline-flex items-center justify-center rounded-full border border-primary px-8 py-4 text-xs tracking-[0.18em] uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                Shop Skincare
              </Link>
            </div>
          </div>

          <div className="fade-up relative">
            <img
              src={heroImg}
              alt="Premium skincare products arranged on a warm ivory surface with sage leaves"
              width={1600}
              height={1200}
              className="aspect-4/3 w-full rounded-3xl object-cover shadow-[var(--shadow-lift)]"
            />
            <div className="absolute -bottom-6 -left-2 hidden rounded-2xl border border-border bg-card px-6 py-4 shadow-[var(--shadow-soft)] sm:block">
              <p className="eyebrow">Matched to you</p>
              <p className="display mt-1 text-lg">4-step routine</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why LUMÉA */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:py-28 lg:px-8">
        <div className="max-w-xl">
          <p className="eyebrow">Why Luméa?</p>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,3rem)] leading-tight">
            A calmer way to choose skincare.
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(({ icon: Icon, title, copy }) => (
            <div
              key={title}
              className="group rounded-2xl border border-border/70 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]"
            >
              <span className="flex size-11 items-center justify-center rounded-full bg-secondary transition-colors group-hover:bg-blush">
                <Icon className="size-[18px] text-sage" strokeWidth={1.5} />
              </span>
              <h3 className="mt-6 text-xl">{title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skin Intelligence */}
      <section className="bg-secondary/50 py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="eyebrow">Skin Intelligence</p>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.1rem)] leading-tight">
              Meet Your Skin Intelligence
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              Answer a few questions about your skin and discover a personalized skincare routine
              built around your needs.
            </p>
            <Link
              to="/assessment"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-xs tracking-[0.18em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
            >
              Start Skin Assessment
              <ArrowRight className="size-4" />
            </Link>
            <p className="mt-8 max-w-md text-xs leading-relaxed text-muted-foreground">
              Skin Intelligence provides general skincare recommendations and is not a medical
              diagnosis. Consult a qualified healthcare professional for medical concerns.
            </p>
          </div>
          <ProfilePreviewCard />
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-5 py-20 md:py-28 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">The Edit</p>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,3rem)]">Quietly effective favourites</h2>
          </div>
          <Link
            to="/shop"
            className="text-xs tracking-[0.16em] text-muted-foreground uppercase transition-colors hover:text-foreground"
          >
            View all products →
          </Link>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Editorial band */}
      <section className="mx-auto max-w-7xl px-5 pb-20 md:pb-28 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl">
          <img
            src={editorialImg}
            alt="Skincare textures and sage leaves on ivory linen"
            loading="lazy"
            width={1400}
            height={900}
            className="h-[22rem] w-full object-cover md:h-[28rem]"
          />
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-foreground/55 to-transparent p-8 md:p-14">
            <div className="max-w-lg">
              <h2 className="text-[clamp(1.7rem,3.5vw,2.6rem)] leading-tight text-background">
                Your skin changes. Your routine should too.
              </h2>
              <Link
                to="/routines"
                className="mt-6 inline-flex rounded-full bg-background px-7 py-3.5 text-xs tracking-[0.18em] text-foreground uppercase"
              >
                Explore Routines
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
