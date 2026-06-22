"use client";

import { motion } from "framer-motion";
import { PenLine, CalendarClock, BellRing, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { stagger, fadeUp } from "@/lib/motion";

const steps = [
  {
    n: "01",
    icon: PenLine,
    title: "Log the call",
    body: "Write the decision, your reasoning, and a confidence percentage. Most entries take under two minutes.",
  },
  {
    n: "02",
    icon: CalendarClock,
    title: "Set a check-in date",
    body: "Pick when this should resurface — six weeks, six months, or whenever it will actually be resolved.",
  },
  {
    n: "03",
    icon: BellRing,
    title: "Get a quiet nudge",
    body: "Afterward emails you on that date, before you've had time to rewrite the story in your memory.",
  },
  {
    n: "04",
    icon: TrendingUp,
    title: "Compare and calibrate",
    body: "Mark the real outcome against your past confidence and watch your calibration chart update.",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="Four steps, repeated every time you're not sure."
          description="The same loop, run on every uncertain call you make — so the pattern in your judgment becomes visible instead of anecdotal."
          align="center"
          className="mx-auto"
        />

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger(0.1)}
          className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {steps.map((step) => (
            <motion.div
              key={step.n}
              variants={fadeUp}
              className="group relative rounded-2xl border border-border bg-bg-elevated p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-soft-lg hover:border-accent/40"
            >
              <span className="font-mono text-xs text-ink-muted">{step.n}</span>
              <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-full border border-border text-accent-text transition-colors group-hover:border-accent/50 group-hover:bg-accent/10">
                <step.icon size={18} strokeWidth={1.75} />
              </div>
              <h3 className="mt-4 font-display text-lg text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{step.body}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
