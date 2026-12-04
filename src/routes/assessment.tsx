import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Sparkles } from "lucide-react";
import { buildProfile, type Answers } from "@/lib/recommendation";
import { useShop } from "@/lib/store";

export const Route = createFileRoute("/assessment")({
  head: () => ({
    meta: [
      { title: "Skin Assessment — LUMÉA SKIN" },
      {
        name: "description",
        content:
          "Complete the 6-step LUMÉA Skin Intelligence assessment to generate your personalized skincare profile and routine.",
      },
      { property: "og:title", content: "Skin Assessment — LUMÉA SKIN" },
      {
        property: "og:description",
        content: "Six quick questions to build your personalized skincare routine.",
      },
    ],
  }),
  component: AssessmentPage,
});

type StepConfig = {
  key: keyof Answers;
  title: string;
  hint: string;
  multi?: boolean;
  options: string[];
};

const STEPS: StepConfig[] = [
  {
    key: "skinType",
    title: "What is your skin type?",
    hint: "Choose the description that feels closest most days.",
    options: ["Dry", "Oily", "Combination", "Normal", "Not sure"],
  },
  {
    key: "concerns",
    title: "What are your main skin concerns?",
    hint: "Select all that apply.",
    multi: true,
    options: [
      "Acne & Breakouts",
      "Dark Spots",
      "Fine Lines",
      "Dryness",
      "Redness",
      "Uneven Texture",
      "Dullness",
    ],
  },
  {
    key: "sensitivity",
    title: "How sensitive is your skin?",
    hint: "This helps us balance active ingredients and soothing formulas.",
    options: ["Not sensitive", "Occasionally sensitive", "Very sensitive", "I'm not sure"],
  },
  {
    key: "experience",
    title: "What is your current skincare experience?",
    hint: "We'll match the complexity of your routine to your comfort level.",
    options: [
      "I'm completely new to skincare",
      "I have a simple routine",
      "I have an established routine",
      "I love experimenting with skincare",
    ],
  },
  {
    key: "goal",
    title: "What is your primary skincare goal?",
    hint: "Pick the outcome you want to prioritize first.",
    options: [
      "Clearer skin",
      "Hydration",
      "Brighter skin",
      "Anti-aging",
      "Smoother texture",
      "Overall skin health",
    ],
  },
  {
    key: "routineLength",
    title: "How much time do you want to spend on your routine?",
    hint: "Consistency always wins over complexity.",
    options: ["2–3 steps", "4–5 steps", "6+ steps"],
  },
];

const INITIAL: Answers = {
  skinType: "",
  concerns: [],
  sensitivity: "",
  experience: "",
  goal: "",
  routineLength: "",
};

function AssessmentPage() {
  const navigate = useNavigate();
  const { setProfile } = useShop();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>(INITIAL);
  const [ready, setReady] = useState(false);

  const step = STEPS[stepIndex]!;
  const progress = Math.round(((stepIndex + 1) / STEPS.length) * 100);

  const canContinue = step.multi
    ? answers.concerns.length > 0
    : Boolean(answers[step.key]);

  const selectOption = (opt: string) => {
    if (step.multi) {
      setAnswers((prev) => ({
        ...prev,
        concerns: prev.concerns.includes(opt)
          ? prev.concerns.filter((c) => c !== opt)
          : [...prev.concerns, opt],
      }));
    } else {
      setAnswers((prev) => ({ ...prev, [step.key]: opt }));
    }
  };

  const handleContinue = () => {
    if (!canContinue) return;
    if (stepIndex < STEPS.length - 1) {
      setStepIndex((i) => i + 1);
      return;
    }
    const profile = buildProfile(answers);
    setProfile(profile);
    setReady(true);
  };

  if (ready) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 py-20 text-center">
        <div className="fade-up w-full rounded-3xl border border-border bg-card p-10 shadow-[var(--shadow-soft)] md:p-14">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-sage/15 text-sage">
            <Sparkles className="size-6" strokeWidth={1.5} />
          </span>
          <p className="eyebrow mt-6">Skin Intelligence Complete</p>
          <h1 className="mt-3 text-[clamp(2rem,4.5vw,3.1rem)] leading-tight">
            Your Skin Profile Is Ready
          </h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            We&apos;ve matched your {answers.skinType.toLowerCase()} skin profile with a morning and
            evening routine tailored to your goals.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              onClick={() => navigate({ to: "/results" })}
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-primary px-8 text-xs tracking-[0.18em] text-primary-foreground uppercase transition-opacity hover:opacity-90"
            >
              View My Skin Profile
              <ArrowRight className="size-4" />
            </button>
            <button
              onClick={() => {
                setReady(false);
                setStepIndex(0);
              }}
              className="inline-flex h-13 items-center justify-center rounded-full border border-border px-7 text-xs tracking-[0.18em] uppercase transition-colors hover:border-primary"
            >
              Review Answers
            </button>
          </div>
          <p className="mt-8 text-xs text-muted-foreground">
            Skin Intelligence provides general skincare recommendations and is not a medical
            diagnosis.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:py-20 lg:px-8">
      <div className="flex items-center justify-between text-xs tracking-[0.16em] text-muted-foreground uppercase">
        <span>Skin Intelligence</span>
        <span>
          Step {stepIndex + 1} of {STEPS.length}
        </span>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-sage transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div key={step.key} className="fade-up mt-12">
        <h1 className="text-[clamp(1.9rem,4.5vw,3rem)] leading-tight">{step.title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">{step.hint}</p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {step.options.map((opt) => {
            const selected = step.multi
              ? answers.concerns.includes(opt)
              : answers[step.key] === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => selectOption(opt)}
                aria-pressed={selected}
                className={`flex min-h-14 items-center justify-between gap-3 rounded-2xl border px-5 py-4 text-left text-sm transition-all ${
                  selected
                    ? "border-sage bg-sage/10 text-foreground shadow-[var(--shadow-soft)]"
                    : "border-border bg-card text-foreground hover:border-primary/50"
                }`}
              >
                <span>{opt}</span>
                <span
                  className={`flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    selected
                      ? "border-sage bg-sage text-sage-foreground"
                      : "border-border"
                  }`}
                >
                  {selected && <Check className="size-3" strokeWidth={2.5} />}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-12 flex items-center justify-between gap-4 border-t border-border/70 pt-6">
        <button
          type="button"
          disabled={stepIndex === 0}
          onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
          className="inline-flex h-12 items-center gap-2 rounded-full border border-border px-6 text-xs tracking-[0.16em] uppercase transition-colors hover:border-primary disabled:opacity-35"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>
        <button
          type="button"
          disabled={!canContinue}
          onClick={handleContinue}
          className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-8 text-xs tracking-[0.18em] text-primary-foreground uppercase transition-opacity hover:opacity-90 disabled:opacity-35"
        >
          {stepIndex === STEPS.length - 1 ? "Build My Profile" : "Continue"}
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}