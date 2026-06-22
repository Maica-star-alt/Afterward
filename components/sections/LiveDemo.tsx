"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const CHECKIN_OPTIONS = ["2 weeks", "1 month", "3 months", "6 months", "1 year"];

const PROMPTS = [
  "Should I take the new job offer?",
  "Is this the right time to raise a round?",
  "Should I hire this candidate?",
  "Is this partnership worth pursuing?",
];

export function LiveDemo() {
  const [decision, setDecision] = useState("");
  const [reasoning, setReasoning] = useState("");
  const [confidence, setConfidence] = useState(70);
  const [checkin, setCheckin] = useState("3 months");
  const [submitted, setSubmitted] = useState(false);
  const [activePrompt, setActivePrompt] = useState<number | null>(null);

  function handlePrompt(i: number, text: string) {
    setActivePrompt(i);
    setDecision(text);
  }

  function handleSubmit() {
    if (!decision.trim()) return;
    setSubmitted(true);
  }

  function handleReset() {
    setDecision("");
    setReasoning("");
    setConfidence(70);
    setCheckin("3 months");
    setSubmitted(false);
    setActivePrompt(null);
  }

  const confidenceColor =
    confidence < 60
      ? "text-negative"
      : confidence < 80
      ? "text-accent-text"
      : "text-positive";

  return (
    <section id="demo" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Try it now"
            title="Write your first entry. Right here."
            description="No signup needed. See exactly what it feels like to log a decision before you know how it turns out."
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-14">
          <GlassCard className="mx-auto max-w-2xl p-7 sm:p-10">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="py-6 text-center"
                >
                  <CheckCircle2 size={40} className="mx-auto text-positive" strokeWidth={1.5} />
                  <h3 className="mt-4 font-display text-2xl text-ink">Entry logged.</h3>
                  <p className="mt-2 text-sm text-ink-muted">
                    We&apos;d remind you to revisit this in{" "}
                    <span className="text-accent-text">{checkin}</span>.
                  </p>

                  <div className="mt-8 rounded-xl border border-border bg-bg p-5 text-left">
                    <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted">
                      Your entry preview
                    </p>
                    <p className="mt-3 font-display text-lg text-ink">{decision}</p>
                    {reasoning && (
                      <p className="mt-2 text-sm text-ink-muted">{reasoning}</p>
                    )}
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                      <span className="font-mono text-xs text-ink-muted">Confidence</span>
                      <span className={`font-display text-xl ${confidenceColor}`}>{confidence}%</span>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-mono text-xs text-ink-muted">Check in</span>
                      <span className="font-mono text-xs text-ink">{checkin} from now</span>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <Button>Save this for real</Button>
                    <Button variant="secondary" onClick={handleReset}>
                      Try another
                    </Button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div>
                    <label className="text-sm font-medium text-ink">
                      What&apos;s the decision?
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {PROMPTS.map((p, i) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => handlePrompt(i, p)}
                          className={`rounded-full border px-3 py-1 font-mono text-[11px] transition-colors ${
                            activePrompt === i
                              ? "border-accent bg-accent/10 text-accent-text"
                              : "border-border text-ink-muted hover:border-accent/50 hover:text-ink"
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={decision}
                      onChange={(e) => { setDecision(e.target.value); setActivePrompt(null); }}
                      placeholder="Or write your own..."
                      className="mt-3 w-full rounded-lg border border-border bg-bg px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-accent placeholder:text-ink-muted/50"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium text-ink">
                      Your reasoning{" "}
                      <span className="font-normal text-ink-muted">(optional)</span>
                    </label>
                    <textarea
                      value={reasoning}
                      onChange={(e) => setReasoning(e.target.value)}
                      placeholder="Why do you think this is the right call? What are you uncertain about?"
                      rows={3}
                      className="mt-2 w-full resize-none rounded-lg border border-border bg-bg px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-accent placeholder:text-ink-muted/50"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium text-ink">
                        How confident are you?
                      </label>
                      <span className={`font-display text-2xl ${confidenceColor}`}>
                        {confidence}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={99}
                      value={confidence}
                      onChange={(e) => setConfidence(Number(e.target.value))}
                      className="mt-3 h-1.5 w-full cursor-pointer accent-[rgb(var(--accent))]"
                    />
                    <div className="mt-1 flex justify-between font-mono text-[10px] text-ink-muted">
                      <span>Not sure (50%)</span>
                      <span>Almost certain (99%)</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-ink">
                      When should we remind you?
                    </label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {CHECKIN_OPTIONS.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setCheckin(opt)}
                          className={`rounded-full border px-3 py-1.5 font-mono text-xs transition-colors ${
                            checkin === opt
                              ? "border-accent bg-accent/10 text-accent-text"
                              : "border-border text-ink-muted hover:border-accent/50 hover:text-ink"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={handleSubmit}
                    disabled={!decision.trim()}
                    className="w-full disabled:opacity-40"
                  >
                    Log this entry <ArrowRight size={15} />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </Reveal>
      </Container>
    </section>
  );
}
