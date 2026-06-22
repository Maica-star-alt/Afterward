"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const quotes = [
  { quote: "I was sure I'd be embarrassed reading my old entries. Instead I found out I'm usually right about people and usually wrong about timelines.", name: "Priya N.", role: "Founder, seed-stage startup" },
  { quote: "The six-week nudge is the whole product for me. By the time I'd normally check on a decision I've already rewritten the story in my head.", name: "Daniel O.", role: "Angel investor" },
  { quote: "We use it for hiring calls as a team. Turns out two of us are reliably overconfident on culture fit. Useful to actually see that.", name: "Marcus T.", role: "Head of Product, SaaS company" },
  { quote: "It's the only journaling tool I've stuck with because there's a reason to come back — the check-in email makes it feel like a commitment.", name: "Sofia R.", role: "Executive coach" },
  { quote: "I used to think I was good at reading markets. Afterward showed me I'm good at reading people and terrible at timing. Game changer.", name: "James K.", role: "Venture partner" },
  { quote: "Three months of entries and I already know more about my own blind spots than a decade of therapy told me.", name: "Yuna L.", role: "Product designer" },
];

const doubled = [...quotes, ...quotes];

export function TestimonialsCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let x = 0;
    let raf: number;
    const speed = 0.4;
    const halfWidth = track.scrollWidth / 2;

    const animate = () => {
      x += speed;
      if (x >= halfWidth) x = 0;
      track.style.transform = `translateX(-${x}px)`;
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    const pause = () => cancelAnimationFrame(raf);
    const resume = () => { raf = requestAnimationFrame(animate); };
    track.addEventListener("mouseenter", pause);
    track.addEventListener("mouseleave", resume);

    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener("mouseenter", pause);
      track.removeEventListener("mouseleave", resume);
    };
  }, []);

  return (
    <section id="testimonials" className="py-24 sm:py-32 overflow-hidden">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="In their words"
            title="What people notice after a few months of entries."
            align="center"
            className="mx-auto"
          />
        </Reveal>
      </Container>

      <div className="mt-14 relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />
        <div ref={trackRef} className="flex gap-5 will-change-transform" style={{ width: "max-content" }}>
          {doubled.map((q, i) => (
            <div
              key={i}
              className="w-80 shrink-0 rounded-2xl border border-border bg-bg-elevated p-6 shadow-soft"
            >
              <p className="font-display text-base leading-snug text-ink">
                &ldquo;{q.quote}&rdquo;
              </p>
              <div className="mt-4 border-t border-border pt-3">
                <p className="text-sm font-medium text-ink">{q.name}</p>
                <p className="font-mono text-xs text-ink-muted">{q.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
