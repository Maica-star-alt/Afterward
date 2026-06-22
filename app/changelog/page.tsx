import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "Changelog" };

const releases = [
  {
    version: "v0.3.0",
    date: "June 2026",
    tag: "New",
    changes: [
      "Live demo on the homepage — try writing an entry without signing up",
      "Stats bar showing total decisions logged and community calibration",
      "Waitlist popup with email capture",
      "Scroll progress indicator and back-to-top button",
      "Custom 404 page",
    ],
  },
  {
    version: "v0.2.0",
    date: "May 2026",
    tag: "Improvement",
    changes: [
      "Dark mode — persisted across sessions, respects system preference",
      "Mobile-responsive navigation with animated slide-out menu",
      "Glassmorphism card design system",
      "Framer Motion scroll-reveal animations throughout",
      "Accessible accordion for FAQ section",
    ],
  },
  {
    version: "v0.1.0",
    date: "April 2026",
    tag: "Launch",
    changes: [
      "Core decision journal: write entries with reasoning and confidence percentage",
      "Check-in scheduling: set a future date to be reminded",
      "Calibration chart: see confidence vs actual outcome over time",
      "Email reminders on check-in dates",
      "CSV and Markdown export",
    ],
  },
];

const tagColors: Record<string, string> = {
  New: "bg-positive/15 text-positive",
  Improvement: "bg-accent/15 text-accent-text",
  Launch: "bg-ink/10 text-ink-muted dark:bg-ink-muted/20",
};

export default function Changelog() {
  return (
    <main className="min-h-screen py-24">
      <Container className="max-w-2xl">
        <ButtonLink href="/" variant="ghost" className="mb-10 -ml-1">
          <ArrowLeft size={15} /> Back
        </ButtonLink>
        <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent-text">What&apos;s new</span>
        <h1 className="mt-3 font-display text-4xl text-ink">Changelog</h1>
        <p className="mt-3 text-sm text-ink-muted">
          Every meaningful change to Afterward, in plain language.
        </p>

        <div className="mt-14 space-y-12">
          {releases.map((r) => (
            <div key={r.version} className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-full before:w-px before:bg-border">
              <div className="absolute left-[-4px] top-2 h-2.5 w-2.5 rounded-full border-2 border-accent bg-bg" />
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-display text-xl text-ink">{r.version}</span>
                <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] ${tagColors[r.tag]}`}>
                  {r.tag}
                </span>
                <span className="font-mono text-xs text-ink-muted">{r.date}</span>
              </div>
              <ul className="mt-4 space-y-2">
                {r.changes.map((c) => (
                  <li key={c} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-text" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
