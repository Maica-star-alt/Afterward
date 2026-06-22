import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <Container className="py-24 text-center">
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-text">
          Entry not found
        </span>
        <h1 className="mt-4 font-display text-5xl text-ink sm:text-7xl">404</h1>
        <p className="mt-4 max-w-sm mx-auto text-base text-ink-muted">
          This page doesn&apos;t exist — but that&apos;s okay. Not every path leads
          somewhere. Log it as a decision and move on.
        </p>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/" variant="secondary">
            <ArrowLeft size={16} /> Back to Afterward
          </ButtonLink>
        </div>
      </Container>
    </main>
  );
}
