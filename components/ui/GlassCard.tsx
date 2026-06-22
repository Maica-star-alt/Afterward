import { type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-bg-elevated/70 backdrop-blur-sm shadow-soft transition-shadow duration-300",
        className
      )}
      {...props}
    />
  );
}
