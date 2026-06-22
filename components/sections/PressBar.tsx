import { Container } from "@/components/ui/Container";

const press = [
  { name: "Product Hunt", detail: "#1 Product of the Day" },
  { name: "Hacker News", detail: "Front Page" },
  { name: "Forbes", detail: "Tools We Love" },
  { name: "Ness Labs", detail: "Featured Tool" },
  { name: "Farnam Street", detail: "Recommended" },
];

export function PressBar() {
  return (
    <section className="border-y border-border py-8">
      <Container>
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted mb-6">
          As seen in
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {press.map((p) => (
            <div key={p.name} className="flex flex-col items-center gap-0.5 opacity-50 hover:opacity-80 transition-opacity">
              <span className="font-display text-base font-medium text-ink">{p.name}</span>
              <span className="font-mono text-[10px] text-ink-muted">{p.detail}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
