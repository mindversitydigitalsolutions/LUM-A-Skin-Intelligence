import { Link } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";

export function ProfilePreviewCard() {
  return (
    <div className="rounded-3xl border border-border bg-card p-7 shadow-[var(--shadow-soft)] md:p-9">
      <div className="flex items-center gap-2">
        <Sparkles className="size-4 text-sage" strokeWidth={1.5} />
        <p className="eyebrow">Your Skin Profile</p>
      </div>

      <dl className="mt-7 space-y-5">
        <div className="flex items-baseline justify-between gap-6 border-b border-border/70 pb-4">
          <dt className="text-sm text-muted-foreground">Skin Type</dt>
          <dd className="display text-xl">Combination</dd>
        </div>
        <div className="flex items-baseline justify-between gap-6 border-b border-border/70 pb-4">
          <dt className="text-sm text-muted-foreground">Primary Concerns</dt>
          <dd className="text-right text-sm">Acne • Uneven Texture • Dark Spots</dd>
        </div>
        <div className="flex items-baseline justify-between gap-6 border-b border-border/70 pb-4">
          <dt className="text-sm text-muted-foreground">Sensitivity</dt>
          <dd className="text-sm">Moderate</dd>
        </div>
        <div className="flex items-baseline justify-between gap-6">
          <dt className="text-sm text-muted-foreground">Recommended Routine</dt>
          <dd className="display text-xl">4 steps</dd>
        </div>
      </dl>

      <Link
        to="/results"
        className="mt-8 flex h-12 items-center justify-center rounded-full bg-sage text-xs tracking-[0.18em] text-sage-foreground uppercase transition-opacity hover:opacity-90"
      >
        View My Recommendations
      </Link>
    </div>
  );
}
