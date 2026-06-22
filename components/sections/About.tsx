import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <SectionHeading
            eyebrow="Why this exists"
            title="Most advice ends right when it would be useful to look back."
            description="You make a hard call, you move on, and the reasoning evaporates. Six months later you remember the outcome but not what you actually believed at the time — so every decision feels like the first one. Afterward keeps the original entry intact, then brings it back exactly when you need it."
          />
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted">
            It isn&apos;t a planner and it isn&apos;t therapy. It&apos;s closer
            to a lab notebook for the choices that don&apos;t come with an
            answer key — kept private, dated, and honest about what you
            actually thought before you knew how things would turn out.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <GlassCard className="rotate-1 p-6 shadow-soft-lg transition-transform duration-500 hover:rotate-0 sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted">
              Entry No. 011 · Mar 14
            </p>
            <h3 className="mt-3 font-display text-xl text-ink">
              Turning down the acquisition offer
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Reasoning: the offer values the team but not the roadmap we&apos;ve
              spent a year on. Walking away costs runway, but I think the
              market catches up to us within 18 months.
            </p>
            <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
              <span className="font-mono text-xs text-ink-muted">Confidence at the time</span>
              <span className="font-display text-lg text-accent-text">72%</span>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-mono text-xs text-ink-muted">Check in on</span>
              <span className="font-mono text-xs text-ink">Sep 14</span>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
