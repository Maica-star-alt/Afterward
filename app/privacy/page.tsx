import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export const metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <main className="min-h-screen py-24">
      <Container className="max-w-2xl">
        <ButtonLink href="/" variant="ghost" className="mb-10 -ml-1">
          <ArrowLeft size={15} /> Back
        </ButtonLink>
        <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent-text">Legal</span>
        <h1 className="mt-3 font-display text-4xl text-ink">Privacy Policy</h1>
        <p className="mt-2 font-mono text-xs text-ink-muted">Last updated: June 2026</p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-ink-muted">
          {[
            { title: "What we collect", body: "We collect your email address (to send check-in reminders), the entries you write, and basic usage data like which features you use. That's it. We don't use third-party trackers." },
            { title: "What we never do", body: "We never sell your data. We never read your entries except to provide the service. We never use your content to train AI models. We never share your information with advertisers." },
            { title: "Check-in emails", body: "We send you reminder emails on the dates you set. You can turn these off at any time in your account settings, or by clicking unsubscribe in any email we send." },
            { title: "Data storage", body: "Your data is stored encrypted at rest using AES-256. Backups are encrypted. We use reputable cloud infrastructure providers bound by data processing agreements." },
            { title: "Your rights", body: "You can export all your data, request deletion, or close your account at any time from your account settings. For GDPR requests, email hello@afterward.app and we'll respond within 30 days." },
            { title: "Cookies", body: "We use one session cookie to keep you logged in. We don't use advertising cookies or cross-site tracking." },
            { title: "Contact", body: "Privacy questions go to hello@afterward.app. We read every message." },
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
