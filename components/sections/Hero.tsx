"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { CalibrationScatter } from "@/components/widgets/CalibrationScatter";
import { fadeUp, stagger } from "@/lib/motion";

function scrollToDemo() {
  document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]"
      />
      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div initial="hidden" animate="show" variants={stagger(0.12)}>
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-bg-elevated px-3 py-1 font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted"
          >
            Entry No. 014 — Today, 9:42 AM
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-4xl leading-[1.08] text-ink text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            Write down what you believe.
            <br />
            Check it later.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg"
          >
            Afterward is a private journal for the calls you&apos;re not sure
            about — the hire, the pitch, the move. Log your reasoning and
            confidence now, get a quiet nudge later, and see exactly where
            your judgment was sharp and where it wasn&apos;t.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
            <Button onClick={scrollToDemo}>
              Start your first entry <ArrowRight size={16} />
            </Button>
            <Button variant="ghost" onClick={scrollToDemo}>
              <PlayCircle size={16} /> Watch a 90-second walkthrough
            </Button>
          </motion.div>

          <motion.p variants={fadeUp} className="mt-8 text-xs text-ink-muted">
            No credit card. Your entries stay private by default.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlassCard className="p-6 shadow-soft-lg sm:p-8">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-display text-base text-ink">Your calibration</p>
                <p className="font-mono text-xs text-ink-muted">Last 24 resolved entries</p>
              </div>
              <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] text-ink-muted">
                90 DAYS
              </span>
            </div>
            <div className="mt-6">
              <CalibrationScatter />
            </div>
          </GlassCard>
        </motion.div>
      </Container>
    </section>
  );
}
