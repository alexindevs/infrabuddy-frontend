"use client";

import { useWizardStore } from "@/lib/store";
import { Container, Workflow, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export function InfraStep() {
  const infra = useWizardStore((s) => s.infra);
  const toggleInfra = useWizardStore((s) => s.toggleInfra);

  const rowClass = (active: boolean) =>
    cn(
      "flex gap-4 items-start rounded-xl border bg-card p-5 cursor-pointer transition-colors",
      active ? "border-primary" : "border-border hover:border-primary/60",
    );

  const checkClass = (active: boolean) =>
    cn(
      "w-[22px] h-[22px] shrink-0 rounded-md flex items-center justify-center text-white",
      active ? "bg-primary" : "border border-[#3a3f4d]",
    );

  return (
    <div>
      <h2 className="text-[clamp(24px,3.4vw,32px)] font-extrabold mb-2">
        What should we generate?
      </h2>
      <p className="text-muted-foreground mb-9">
        Pick at least one, you can grab both.
      </p>
      <div className="flex flex-col gap-3.5">
        <div className={rowClass(infra.docker)} onClick={() => toggleInfra("docker")}>
          <div className={checkClass(infra.docker)}>
            {infra.docker && <Check className="h-3.5 w-3.5" />}
          </div>
          <div>
            <div className="flex items-center gap-2 font-bold text-base mb-1">
              <Container className="h-4 w-4 text-primary" />
              Docker setup
            </div>
            <div className="text-muted-foreground text-sm">
              A production Dockerfile plus a .dockerignore tuned to your stack.
            </div>
          </div>
        </div>
        <div className={rowClass(infra.gh)} onClick={() => toggleInfra("gh")}>
          <div className={checkClass(infra.gh)}>
            {infra.gh && <Check className="h-3.5 w-3.5" />}
          </div>
          <div>
            <div className="flex items-center gap-2 font-bold text-base mb-1">
              <Workflow className="h-4 w-4 text-primary" />
              GitHub Actions CI/CD
            </div>
            <div className="text-muted-foreground text-sm">
              A workflow that builds, tests, and optionally deploys on every push.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
