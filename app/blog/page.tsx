import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowLeft, ArrowRight } from "lucide-react";

export const metadata = { title: "Blog" };

const posts = [
  {
    slug: "overconfidence",
    date: "June 12, 2026",
    readTime: "5 min",
    title: "Why smart people are overconfident — and what to do about it",
    excerpt:
      "Research consistently shows that the more expertise someone has in a domain, the more accurately they know the limits of that expertise. The trouble is most of us don't track our predictions long enough to find out.",
  },
  {
    slug: "decision-journaling",
    date: "May 28, 2026",
    readTime: "4 min",
    title: "The case for writing down decisions before you know how they turn out",
    excerpt:
      "Memory is reconstructive, not reproductive. When we remember past decisions, we don't play them back like a recording — we rebuild them using what we now know. A decision journal is the antidote.",
  },
];

export default function Blog() {
  return (
    <main className="min-h-screen py-24">
      <Container className="max-w-2xl">
        <ButtonLink href="/" variant="ghost" className="mb-10 -ml-1">
          <ArrowLeft size={15} /> Back
        </ButtonLink>
        <span className="font-mono text-xs uppercase tracking-[0.1em] text-accent-text">Writing</span>
        <h1 className="mt-3 font-display text-4xl text-ink">Blog</h1>
        <p className="mt-3 text-sm text-ink-muted">
          On decisions, calibration, and the practice of keeping score.
        </p>

        <div className="mt-14 space-y-8">
          {posts.map((post) => (
            <article key={post.slug} className="group rounded-2xl border border-border p-7 transition-all hover:-translate-y-0.5 hover:shadow-soft-lg hover:border-accent/40">
              <div className="flex items-center gap-3 font-mono text-xs text-ink-muted">
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime} read</span>
              </div>
              <h2 className="mt-3 font-display text-xl text-ink group-hover:text-accent-text transition-colors">
                {post.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{post.excerpt}</p>
              <div className="mt-5 flex items-center gap-1.5 font-mono text-xs text-accent-text">
                Read more <ArrowRight size={13} />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </main>
  );
}
