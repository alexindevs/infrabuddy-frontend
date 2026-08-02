"use client";

import { useWizardStore } from "@/lib/store";
import { Server, Box, Network } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComputeId } from "@/lib/types";

const COMPUTE_OPTIONS: Array<{
  id: ComputeId;
  name: string;
  description: string;
  icon: typeof Server;
}> = [
  {
    id: "ec2",
    name: "EC2",
    description:
      "VPC, an Application Load Balancer, and an Auto Scaling Group. The classic setup, full control.",
    icon: Server,
  },
  {
    id: "ecs",
    name: "ECS Fargate",
    description: "Containerized and serverless, no instances to patch.",
    icon: Box,
  },
  {
    id: "eks",
    name: "EKS",
    description: "Kubernetes, if that's what your team already runs.",
    icon: Network,
  },
];

export function TfComputeStep() {
  const tfCompute = useWizardStore((s) => s.tfCompute);
  const selectCompute = useWizardStore((s) => s.selectCompute);

  return (
    <div>
      <h2 className="text-[clamp(24px,3.4vw,32px)] font-extrabold mb-2">
        Choose your compute
      </h2>
      <p className="text-muted-foreground mb-9">How should this run on AWS?</p>
      <div
        className="grid gap-[18px]"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))" }}
      >
        {COMPUTE_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const active = tfCompute === opt.id;
          return (
            <div
              key={opt.id}
              onClick={() => selectCompute(opt.id)}
              className={cn(
                "rounded-xl border bg-card p-6 cursor-pointer transition-colors",
                active ? "border-primary" : "border-border hover:border-primary/60",
              )}
            >
              <Icon className="h-6 w-6 text-primary mb-3" />
              <div className="text-lg font-bold mb-2.5">{opt.name}</div>
              <div className="text-muted-foreground text-sm leading-relaxed">
                {opt.description}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
