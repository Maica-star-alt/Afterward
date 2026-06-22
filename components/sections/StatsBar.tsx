"use client";

import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";

const stats = [
  { value: 2400, suffix: "+", label: "decisions logged" },
  { value: 318, suffix: "", label: "active users" },
  { value: 89, suffix: "%", label: "say it sharpened their thinking" },
  { value: 94, suffix: "%", label: "entries resolved on time" },
];

function useCountUp(target: number, duration = 1800, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(ease * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function StatItem({ value, suffix, label, start }: { value: number; suffix: string; label: string; start: boolean }) {
  const count = useCountUp(value, 1600, start);
  return (
    <div className="flex flex-col items-center gap-1 px-8 py-6 text-center">
      <span className="font-display text-3xl text-ink sm:text-4xl">
        {count.toLocaleString()}{suffix}
      </span>
      <span className="font-mono text-xs uppercase tracking-[0.1em] text-ink-muted">{label}</span>
    </div>
  );
}

export function StatsBar() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="border-y border-border bg-bg-elevated/50">
      <Container>
        <div className="grid grid-cols-2 divide-x divide-y divide-border lg:grid-cols-4 lg:divide-y-0">
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} start={visible} />
          ))}
        </div>
      </Container>
    </section>
  );
}
