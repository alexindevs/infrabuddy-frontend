"use client";

import { cn } from "@/lib/utils";

interface PillProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

export function Pill({ label, active, onClick }: PillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-lg border px-4 py-2.5 font-mono text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer",
        active
          ? "border-primary bg-primary/15 text-[#c9d4ff]"
          : "border-border bg-secondary text-muted-foreground hover:border-primary/60",
      )}
    >
      {label}
    </button>
  );
}
