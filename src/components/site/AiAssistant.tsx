import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, X } from "lucide-react";

type Message = { role: "ai" | "user"; text: string };

const GREETING =
  "Hi! I'm LUMÉA AI. I can help you discover products, understand your skin profile and build a simple skincare routine.";

const SUGGESTIONS = [
  "What products are right for oily skin?",
  "Build me a simple routine.",
  "What's good for dark spots?",
  "Help me choose a moisturizer.",
];

/** Demo assistant: scripted, rules-based replies. A future version swaps
 *  `respond()` for a server function calling a hosted AI model. */
function respond(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("oily"))
    return "For oily skin I'd start light: the Gentle Foaming Cleanser, the Niacinamide Clarity Treatment in the evening, and the Lightweight Hydrating Moisturizer. Finish every morning with Daily SPF 50 Fluid.";
  if (q.includes("routine"))
    return "A simple four-step routine: cleanse, one targeted serum, moisturise, then SPF in the morning. In the evening drop the SPF and swap the serum for a treatment. Want me to personalise it? Take the 6-question Skin Assessment.";
  if (q.includes("dark spot") || q.includes("bright"))
    return "For the look of dark spots, the Brightening Vitamin C Serum in the morning pairs nicely with the Niacinamide Clarity Treatment at night — and daily SPF matters most of all for keeping tone even.";
  if (q.includes("moisturi"))
    return "If your skin runs oily or combination, the Lightweight Hydrating Moisturizer layers beautifully. If it feels tight or dry, the Barrier Repair Moisturizer is richer and more cushioning.";
  if (q.includes("sensitiv") || q.includes("redness"))
    return "For reactive skin I'd keep it minimal and fragrance-free: the Calming Cream Cleanser and the Barrier Repair Moisturizer, introducing anything active very slowly.";
  if (q.includes("acne") || q.includes("breakout"))
    return "For breakout-prone skin, the Niacinamide Clarity Treatment plus the Clarifying Clay Mask once or twice weekly is a gentle place to start. For persistent or painful breakouts, a qualified healthcare professional is the right next step.";
  return "Happy to help. Tell me your skin type and main concern, or take the Skin Assessment and I'll build a routine around your profile. Note that I share general skincare guidance, not medical advice.";
}

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: "ai", text: GREETING }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { role: "ai", text: respond(text) }]);
      setTyping(false);
    }, 650);
  };

  return (
    <>
      {open && (
        <div className="fade-up fixed right-4 bottom-4 z-50 flex h-[min(34rem,80vh)] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-lift)]">
          <div className="flex items-center justify-between border-b border-border bg-secondary/60 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-full bg-sage text-sage-foreground">
                <Sparkles className="size-4" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-sm tracking-[0.14em] uppercase">Luméa AI</p>
                <p className="text-[11px] text-muted-foreground">Skincare assistant · demo</p>
              </div>
            </div>
            <button
              aria-label="Close assistant"
              onClick={() => setOpen(false)}
              className="flex size-8 items-center justify-center rounded-full transition-colors hover:bg-background"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "ai"
                    ? "max-w-[85%] rounded-2xl rounded-tl-sm bg-secondary px-4 py-3 text-sm leading-relaxed"
                    : "ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-primary px-4 py-3 text-sm leading-relaxed text-primary-foreground"
                }
              >
                {m.text}
              </div>
            ))}
            {typing && (
              <div className="w-16 rounded-2xl rounded-tl-sm bg-secondary px-4 py-3 text-sm text-muted-foreground">
                •••
              </div>
            )}
            {messages.length === 1 && (
              <div className="space-y-2 pt-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="block w-full rounded-full border border-border px-4 py-2.5 text-left text-xs transition-colors hover:bg-secondary"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-border px-4 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about your skin…"
              className="h-10 flex-1 rounded-full bg-secondary px-4 text-sm placeholder:text-muted-foreground focus:ring-1 focus:ring-ring focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground"
            >
              <Send className="size-4" strokeWidth={1.6} />
            </button>
          </form>
        </div>
      )}

      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed right-4 bottom-4 z-50 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-5 text-primary-foreground shadow-[var(--shadow-lift)] transition-transform hover:scale-105"
        >
          <Sparkles className="size-4" strokeWidth={1.5} />
          <span className="text-[11px] tracking-[0.18em] uppercase">Luméa AI</span>
        </button>
      )}
    </>
  );
}
