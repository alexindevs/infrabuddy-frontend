"use client";

import { Cloud, Server, Boxes } from "lucide-react";
import { StackIcon } from "@/components/stack-icon";
import { STACKS, COMPUTE_NAMES } from "@/lib/constants";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import type { ComputeId } from "@/lib/types";

const COMPUTE_ICONS: Record<ComputeId, typeof Server> = {
  ec2: Server,
  ecs: Boxes,
  eks: Cloud,
};

export function StacksSection() {
  return (
    <section className="relative mx-auto max-w-[1000px] px-6 py-24 sm:px-10">
      <Reveal className="text-center">
        <h2 className="text-[clamp(24px,3vw,36px)] font-extrabold mb-3">
          Six stacks. Three ways to run on AWS.
        </h2>
        <p className="mx-auto max-w-[520px] text-muted-foreground mb-12">
          Pick your framework for app-level scaffolding, or go straight to cloud
          infrastructure and pick a compute target.
        </p>
      </Reveal>

      <RevealGroup className="grid gap-4 mb-14" >
        <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))" }}>
          {STACKS.map((st) => (
            <RevealItem key={st.id}>
              <div className="h-full rounded-xl border border-border bg-card p-6 text-left transition-colors hover:border-primary/60">
                <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10 mb-4">
                  <StackIcon stack={st.id} className="h-5 w-5 text-primary" />
                </div>
                <div className="text-[16px] font-bold mb-1">{st.name}</div>
                <div className="text-muted-foreground text-[13px] leading-relaxed">
                  {st.tagline}
                </div>
              </div>
            </RevealItem>
          ))}
        </div>
      </RevealGroup>

      <Reveal delay={0.1}>
        <div className="rounded-xl border border-border bg-card px-6 py-7 sm:px-10">
          <div className="mb-6 text-center font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground">
            Or provision cloud infrastructure directly
          </div>
          <div className="flex flex-wrap justify-center gap-8">
            {(Object.keys(COMPUTE_NAMES) as ComputeId[]).map((id) => {
              const Icon = COMPUTE_ICONS[id];
              return (
                <div key={id} className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-primary" strokeWidth={1.75} />
                  <span className="font-mono text-sm">{COMPUTE_NAMES[id]}</span>
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
