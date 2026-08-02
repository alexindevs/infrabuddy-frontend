"use client";

import { useWizardStore } from "@/lib/store";
import { StackIcon } from "@/components/stack-icon";
import { STACKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function StackStep() {
  const stack = useWizardStore((s) => s.stack);
  const selectStack = useWizardStore((s) => s.selectStack);

  return (
    <div>
      <h2 className="text-[clamp(24px,3.4vw,32px)] font-extrabold mb-2">
        Pick your stack
      </h2>
      <p className="text-muted-foreground mb-9">
        This decides what goes in your Dockerfile and how the build gets configured.
      </p>
      <div
        className="grid gap-4"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}
      >
        {STACKS.map((st) => (
          <div
            key={st.id}
            onClick={() => selectStack(st.id)}
            className={cn(
              "rounded-xl border bg-card p-[22px] text-left cursor-pointer transition-colors",
              stack === st.id ? "border-primary" : "border-border hover:border-primary/60",
            )}
          >
            <div className="flex items-center justify-center h-10">
              <StackIcon stack={st.id} className="h-8 w-8 text-primary" />
            </div>
            <div className="text-[17px] font-bold mt-3.5 mb-1.5">{st.name}</div>
            <div className="text-muted-foreground text-[13px] leading-relaxed">
              {st.tagline}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
