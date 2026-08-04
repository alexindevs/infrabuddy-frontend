"use client";

import { GitBranch, Terminal, Cloud, Unlock } from "lucide-react";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

const ITEMS = [
  {
    icon: GitBranch,
    title: "Two CI providers, one wizard",
    body: "GitHub Actions or CircleCI. Same questions, correct config either way, down to base64-encoded deploy keys.",
  },
  {
    icon: Terminal,
    title: "Real deploys for compiled languages",
    body: "Go, Rust, and Java don't get a hacky pm2 wrapper. They get a generated systemd unit that self-installs on first deploy.",
  },
  {
    icon: Cloud,
    title: "Actual AWS infrastructure",
    body: "EC2 behind an ALB with an autoscaling group, ECS Fargate, or EKS with IRSA, generated as real Terraform, not a YAML stub.",
  },
  {
    icon: Unlock,
    title: "Zero lock-in",
    body: "The output is plain Dockerfiles, YAML, and HCL. Nothing in the generated code depends on InfraBuddy again.",
  },
];

export function DifferentiatorsSection() {
  return (
    <section className="relative mx-auto max-w-[1000px] px-6 py-24 sm:px-10">
      <Reveal className="text-center">
        <h2 className="text-[clamp(24px,3vw,36px)] font-extrabold mb-3">
          Not just a Dockerfile generator
        </h2>
        <p className="mx-auto max-w-[520px] text-muted-foreground mb-12">
          The parts that are easy to skip are usually the parts that matter.
        </p>
      </Reveal>

      <RevealGroup
        className="grid gap-4 sm:grid-cols-2"
        stagger={0.1}
      >
        {ITEMS.map((item) => (
          <RevealItem key={item.title}>
            <div className="h-full rounded-xl border border-border bg-card p-6">
              <item.icon className="h-5 w-5 text-primary mb-4" strokeWidth={1.75} />
              <div className="text-[16px] font-bold mb-2">{item.title}</div>
              <div className="text-muted-foreground text-sm leading-relaxed">
                {item.body}
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
