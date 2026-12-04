import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { ProfilePreviewCard } from "@/components/site/ProfilePreviewCard";
import portraitImg from "@/assets/portrait.jpg";

export const Route = createFileRoute("/skin-intelligence")({
  head: () => ({
    meta: [
      { title: "Skin Intelligence — LUMÉA SKIN" },
      {
        name: "description",
        content:
          "Meet LUMÉA Skin Intelligence: an AI-powered skincare assessment that builds a personalized routine around your skin profile.",
      },
      { property: "og:title", content: "Skin Intelligence — LUMÉA SKIN" },
      {
        property: "og:description",
        content: "Answer six quick questions to uncover your personalized skincare routine.",
      },
    ],
  }),
  component: SkinIntelligencePage,
});

const STEPS = [
  {
    step: "01",
    icon: Sparkles,
    title: "Share your skin profile",
    copy: "Six thoughtful questions covering skin type, concerns, sensitivity, experience, goals and preferred routine length.",
  },
  {
    step: "02",
    icon: Layers,
    title: "Receive a tailored routine",
    copy: "Skin Intelligence pairs compatible morning and evening formulas so every step has a clear purpose.",
  },
  {
    step: "03",
    icon: CheckCircle2,
    title: "Shop with clarity",
    copy: "Understand why each product was chosen for you, add individual items or shop your full routine in one click.",
  },
];

function SkinIntelligencePage() {
  return (
    <>
      <section className="bg-secondary/45 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <div className="fade-up">
            <p className="eyebrow">AI-Powered Personalization</p>
            <h1 className="mt-4 text-[clamp(2.3rem,5vw,4rem)] leading-[1.06]">
              Meet Your Skin Intelligence
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
              Answer a few questions about your skin and discover a personalized skincare routine
              built around your needs.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/assessment"
                className="group inline-flex h-13 items-center gap-2 rounded-full bg-primary px-8 text-xs tracking-[0.18em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
              >
                Start Skin Assessment
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/results"
                className="inline-flex h-13 items-center rounded-full border border-primary px-7 text-xs tracking-[0.18em] uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                View Sample Profile
              </Link>
            </div>
            <p className="mt-7 max-w-md text-xs leading-relaxed text-muted-foreground">
              Skin Intelligence provides general skincare recommendations and is not a medical
              diagnosis. Consult a qualified healthcare professional for medical concerns.
            </p>
          </div>
          <div className="fade-up">
            <ProfilePreviewCard />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 md:py-28 lg:px-8">
        <div className="max-w-xl">
          <p className="eyebrow">How It Works</p>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,3rem)] leading-tight">
            From guesswork to a calm, considered routine.
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map(({ step, icon: Icon, title, copy }) => (
            <div key={step} className="rounded-2xl border border-border/70 bg-card p-8">
              <div className="flex items-center justify-between">
                <span className="eyebrow">{step}</span>
                <Icon className="size-4 text-sage" strokeWidth={1.5} />
              </div>
              <h3 className="mt-6 text-2xl">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-12 lg:px-8">
        <div className="grid items-center gap-10 overflow-hidden rounded-3xl border border-border/70 bg-card lg:grid-cols-2">
          <img
            src={portraitImg}
            alt="Healthy glowing skin in soft natural daylight"
            loading="lazy"
            width={1200}
            height={1408}
            className="h-80 w-full object-cover lg:h-full lg:max-h-[28rem]"
          />
          <div className="p-8 md:p-14">
            <p className="eyebrow">Ready in 2 minutes</p>
            <h2 className="mt-4 text-[clamp(1.8rem,3.6vw,2.7rem)] leading-tight">
              Your routine, calibrated to today.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Skin shifts with seasons, stress and climate. Retake your Skin Assessment whenever
              your skin feels different to refresh your routine.
            </p>
            <Link
              to="/assessment"
              className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-sage px-7 text-xs tracking-[0.18em] text-sage-foreground uppercase transition-opacity hover:opacity-90"
            >
              Begin Assessment
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}