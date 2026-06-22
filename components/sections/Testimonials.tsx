import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";

const quotes = [
  {
    quote:
      "I was sure I'd be embarrassed reading my old entries. Instead I found out I'm usually right about people and usually wrong about timelines. That's now just a known input when I plan.",
    name: "Priya N.",
    role: "Founder, seed-stage logistics startup",
  },
  {
    quote:
      "The six-week nudge is the whole product for me. By the time I'd normally check on a decision I've already rewritten the story in my head. This catches me before that happens.",
    name: "Daniel O.",
    role: "Angel investor",
  },
  {
    quote:
      "We started using it for hiring calls as a team. Turns out two of us are reliably overconfident on culture fit and underconfident on technical screens. Useful to actually see that.",
    name: "Marcus T.",
    role: "Head of Product, mid-size SaaS company",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="In their words"
          title="What people notice after a few months of entries."
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal key={q.name} delay={i * 0.1}>
              <GlassCard className="flex h-full flex-col p-7">
                <p className="font-display text-lg leading-snug text-ink text-balance">
                  &ldquo;{q.quote}&rdquo;
                </p>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="text-sm font-medium text-ink">{q.name}</p>
                  <p className="font-mono text-xs text-ink-muted">{q.role}</p>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
