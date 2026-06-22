import { Lock, ShieldCheck, EyeOff, FileX } from "lucide-react";
import { Container } from "@/components/ui/Container";

const badges = [
  { icon: Lock, label: "256-bit encrypted", detail: "End-to-end at rest" },
  { icon: ShieldCheck, label: "GDPR ready", detail: "EU data residency available" },
  { icon: EyeOff, label: "Never sold", detail: "Your data is not our product" },
  { icon: FileX, label: "Export any time", detail: "Own your entries forever" },
];

export function TrustBadges() {
  return (
    <section className="py-14 border-t border-border">
      <Container>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {badges.map(({ icon: Icon, label, detail }) => (
            <div key={label} className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-bg-elevated text-accent-text">
                <Icon size={18} strokeWidth={1.5} />
              </div>
              <p className="text-sm font-medium text-ink">{label}</p>
              <p className="font-mono text-[10px] text-ink-muted">{detail}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
