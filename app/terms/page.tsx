import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "Terms of Service" };

export default function Terms() {
  return (
    <main className="min-h-screen py-24">
      <Container className="max-w-2xl">
        <ButtonLink href="/" variant="ghost" className="mb-10 -ml-1">
          <ArrowLeft size={15} /> Back
        </ButtonLink>
        <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent-text">Legal</span>
        <h1 className="mt-3 font-display text-4xl text-ink">Terms of Service</h1>
        <p className="mt-2 font-mono text-xs text-ink-muted">Last updated: June 2026</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-ink-muted">
          {[
            { title: "1. Acceptance", body: "By using Afterward, you agree to these terms. If you don't agree, please don't use the service. We'll try to keep the legal language minimal and honest." },
            { title: "2. Your entries", body: "Everything you write belongs to you. We don't claim any ownership over your content. You can export it any time, and we'll delete it promptly if you close your account." },
            { title: "3. Privacy", body: "Your entries are private by default. We don't read them, sell them, or use them to train machine learning models. See our Privacy Policy for the full picture." },
            { title: "4. What we provide", body: "Afterward is provided as-is. We aim for high uptime but can't guarantee it. We're not liable for decisions you make based on insights from the app — you're still the one making the calls." },
            { title: "5. Payments", body: "Paid plans are billed monthly or annually. You can cancel any time and won't be charged again. We don't offer refunds for partial periods, but contact us and we'll do our best to be reasonable." },
            { title: "6. Changes", body: "We'll update these terms occasionally. If the changes are significant, we'll email you 30 days in advance. Continuing to use Afterward after that means you accept the new terms." },
            { title: "7. Contact", body: "Questions about these terms? Email us at hello@afterward.app. We respond to every message." },
          ].map((s) => (
            <div key={s.title}>
              <h2 className="font-display text-lg text-ink">{s.title}</h2>
              <p className="mt-2">{s.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
