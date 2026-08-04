"use client";

import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";

const STEPS = [
  {
    n: "01",
    title: "Answer a few questions",
    body: "Pick a stack or a cloud target, then tell it about your ports, database, and how you deploy.",
  },
  {
    n: "02",
    title: "It generates the real thing",
    body: "Dockerfiles, CI workflows, and Terraform modules get rendered from your exact answers, not a generic template.",
  },
  {
    n: "03",
    title: "Download and ship",
    body: "Unzip it into your repo. docker compose up, terraform apply, or push to trigger the pipeline you just got.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="relative mx-auto max-w-[1000px] px-6 py-24 sm:px-10">
      <Reveal className="text-center">
        <h2 className="text-[clamp(24px,3vw,36px)] font-extrabold mb-3">
          How it works
        </h2>
        <p className="mx-auto max-w-[480px] text-muted-foreground mb-14">
          Under a minute from first question to a zip in your downloads folder.
        </p>
      </Reveal>

      <RevealGroup className="relative grid gap-8 sm:grid-cols-3" stagger={0.12}>
        <div
          className="pointer-events-none absolute top-6 left-0 right-0 hidden h-px bg-border sm:block"
          aria-hidden
        />
        {STEPS.map((step) => (
          <RevealItem key={step.n} className="relative">
            <div className="relative z-10 mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-primary/40 bg-background font-mono text-sm font-bold text-primary">
              {step.n}
            </div>
            <div className="text-[17px] font-bold mb-2">{step.title}</div>
            <div className="text-muted-foreground text-sm leading-relaxed">
              {step.body}
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
