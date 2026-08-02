"use client";

import { useWizardStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function PathStep() {
  const path = useWizardStore((s) => s.path);
  const selectPath = useWizardStore((s) => s.selectPath);

  const cardClass = (active: boolean) =>
    cn(
      "rounded-xl border bg-card p-8 text-left cursor-pointer transition-colors",
      active ? "border-primary" : "border-border hover:border-primary/60",
    );

  return (
    <div>
      <h2 className="text-[clamp(24px,3.4vw,32px)] font-extrabold mb-2">
        What are we building today?
      </h2>
      <p className="text-muted-foreground mb-9">
        Pick a track. You can always come back and run the other one later.
      </p>
      <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
        <div className={cardClass(path === "app")} onClick={() => selectPath("app")}>
          <div className="font-mono text-xs text-[#8fa5f5] mb-3.5">01</div>
          <div className="text-xl font-bold mb-2.5">Scaffold app infrastructure</div>
          <div className="text-muted-foreground text-sm leading-relaxed">
            Docker setup and CI/CD for a backend service you&apos;re already writing.
          </div>
        </div>
        <div className={cardClass(path === "cloud")} onClick={() => selectPath("cloud")}>
          <div className="font-mono text-xs text-[#8fa5f5] mb-3.5">02</div>
          <div className="text-xl font-bold mb-2.5">Provision cloud infrastructure</div>
          <div className="text-muted-foreground text-sm leading-relaxed">
            Terraform for the AWS resources your app runs on.
          </div>
        </div>
      </div>
    </div>
  );
}
