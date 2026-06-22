"use client";

import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const tiers = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Try the loop on a few real decisions.",
    features: ["Up to 10 entries a month", "Check-in reminders by email", "Basic calibration chart"],
    cta: "Start for free",
    highlight: false,
  },
  {
    name: "Personal",
    price: "$7",
    period: "/ month",
    description: "For anyone journaling decisions regularly.",
    features: [
      "Unlimited entries",
      "Custom check-in schedules",
      "Full calibration history",
      "Export to CSV or Markdown",
      "Tag and filter by decision type",
    ],
    cta: "Start your trial",
    highlight: true,
  },
  {
    name: "Teams",
    price: "$15",
    period: "/ user / month",
    description: "Shared calibration across a hiring panel or leadership team.",
    features: [
      "Everything in Personal",
      "Shared team decisions",
      "Aggregate calibration by person",
      "Admin controls and SSO",
    ],
    cta: "Talk to us",
    highlight: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Straightforward pricing, cancel any time."
          description="Every plan keeps your entries private and exportable. There is no tier where Afterward owns your data."
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1",
                  tier.highlight
                    ? "border-accent/60 bg-bg-elevated shadow-glow"
                    : "border-border bg-bg-elevated shadow-soft hover:shadow-soft-lg"
                )}
              >
                {tier.highlight && (
                  <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-accent-foreground">
                    Most chosen
                  </span>
                )}
                <h3 className="font-display text-xl text-ink">{tier.name}</h3>
                <p className="mt-1 text-sm text-ink-muted">{tier.description}</p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl text-ink">{tier.price}</span>
                  <span className="font-mono text-xs text-ink-muted">{tier.period}</span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink-muted">
                      <Check size={16} className="mt-0.5 shrink-0 text-accent-text" strokeWidth={2} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={tier.highlight ? "primary" : "secondary"}
                  className="mt-8 w-full"
                >
                  {tier.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
