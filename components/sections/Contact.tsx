"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: wire this up to your email/backend provider of choice
    // (Resend, Formspree, a Next.js API route, etc). This just
    // simulates a submission so the form is fully functional in the UI.
    setStatus("sent");
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:items-start">
        <Reveal>
          <SectionHeading
            eyebrow="Get in touch"
            title="Questions about Teams plans or anything else."
            description="We read every message ourselves — usually within a business day."
          />
          <a
            href="mailto:hello@afterward.app"
            className="mt-6 inline-flex items-center gap-2 text-sm text-accent-text hover:underline"
          >
            <Mail size={16} /> hello@afterward.app
          </a>
        </Reveal>

        <Reveal delay={0.1}>
          <GlassCard className="p-7 sm:p-8">
            {status === "sent" ? (
              <div role="status" className="py-10 text-center">
                <p className="font-display text-xl text-ink">Message sent.</p>
                <p className="mt-2 text-sm text-ink-muted">
                  Thanks — we&apos;ll get back to you within a business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="text-sm font-medium text-ink">
                      Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="mt-2 w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="text-sm font-medium text-ink">
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="mt-2 w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="text-sm font-medium text-ink">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="mt-2 w-full resize-none rounded-lg border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none transition-colors focus:border-accent"
                  />
                </div>
                <Button type="submit" className="w-full sm:w-auto">
                  Send message
                </Button>
              </form>
            )}
          </GlassCard>
        </Reveal>
      </Container>
    </section>
  );
}
