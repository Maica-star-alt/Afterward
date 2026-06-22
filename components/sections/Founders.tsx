import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";

const founders = [
  {
    name: "Alex Mercer",
    role: "Co-founder & CEO",
    story:
      "I made a hiring decision I was 90% sure about. Three months later it fell apart. When I tried to remember what I'd actually thought at the time, I couldn't — I'd already rewritten the story. That's why I built this.",
    initials: "AM",
  },
  {
    name: "Sarah Chen",
    role: "Co-founder & CTO",
    story:
      "I kept a private spreadsheet of predictions for years. It was ugly but it worked — I got noticeably better at calling technical decisions. Afterward is that spreadsheet, done properly.",
    initials: "SC",
  },
];

export function Founders() {
  return (
    <section id="founders" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Who built this"
            title="Two people who kept score on themselves and got better."
            description="Afterward started as a personal tool. We open-sourced it to ourselves first, then realized everyone with a hard job needed it."
            align="center"
            className="mx-auto"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
          {founders.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.1}>
              <GlassCard className="p-7">
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent/15 border border-accent/30">
                    <span className="font-display text-lg text-accent-text">{f.initials}</span>
                  </div>
                  <div>
                    <p className="font-medium text-ink">{f.name}</p>
                    <p className="font-mono text-xs text-ink-muted">{f.role}</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-relaxed text-ink-muted italic">
                  &ldquo;{f.story}&rdquo;
                </p>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
