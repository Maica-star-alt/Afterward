"use client";

import { useEffect, useState } from "react";

export function LiveCounter() {
  const [count, setCount] = useState(3);

  useEffect(() => {
    // Tick up by 1 every 18–40 seconds to feel organic
    const tick = () => {
      setCount((c) => c + 1);
      const next = 18000 + Math.random() * 22000;
      setTimeout(tick, next);
    };
    const initial = 8000 + Math.random() * 10000;
    const t = setTimeout(tick, initial);
    return () => clearTimeout(t);
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg-elevated px-3 py-1 font-mono text-[11px] text-ink-muted">
      <span className="h-1.5 w-1.5 rounded-full bg-positive animate-pulse" />
      {count} decisions logged in the last hour
    </span>
  );
}
