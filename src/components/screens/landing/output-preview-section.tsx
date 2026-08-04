"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Reveal } from "@/components/motion/reveal";

const TABS = [
  { id: "docker", label: "Dockerfile", filename: "docker/Dockerfile" },
  { id: "ci", label: "CI Pipeline", filename: ".github/workflows/ci.yml" },
  { id: "terraform", label: "Terraform", filename: "terraform/ec2.tf" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const SNIPPETS: Record<TabId, string> = {
  docker: `FROM node:slim AS builder
WORKDIR /app

COPY package*.json ./
RUN npm install
COPY src ./src
RUN npm run build

FROM node:slim AS prod
WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY --from=builder /app/dist ./dist

ENV NODE_ENV=production
EXPOSE 3000
CMD ["node", "dist/main"]`,
  ci: `name: Build and Test (Node.js)

on:
  push:
    branches: [main]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 20
      - run: npm ci
      - run: npm run build
      - run: npm run test

      - name: Build Docker image
        run: docker compose -f docker/compose.yml build

      - name: Push Docker image
        run: |
          docker tag myapi_app:latest $IMAGE:latest
          docker push $IMAGE:latest`,
  terraform: `resource "aws_lb" "main" {
  name               = "myapi-alb"
  internal           = false
  load_balancer_type = "application"
  security_groups    = [aws_security_group.alb.id]
  subnets            = aws_subnet.public[*].id
}

resource "aws_autoscaling_group" "app" {
  name                = "myapi-asg"
  min_size            = var.min_size
  max_size            = var.max_size
  desired_capacity    = var.desired_capacity
  vpc_zone_identifier = aws_subnet.private[*].id
  target_group_arns   = [aws_lb_target_group.app.arn]
  health_check_type   = "ELB"

  launch_template {
    id      = aws_launch_template.app.id
    version = "$Latest"
  }
}`,
};

export function OutputPreviewSection() {
  const [active, setActive] = useState<TabId>("docker");

  return (
    <section className="relative mx-auto max-w-[900px] px-6 py-24 sm:px-10">
      <Reveal className="text-center">
        <h2 className="text-[clamp(24px,3vw,36px)] font-extrabold mb-3">
          Real output, not a stub
        </h2>
        <p className="mx-auto max-w-[520px] text-muted-foreground mb-10">
          Every file is tuned to the answers you gave, ready to commit as-is.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between border-b border-border bg-[#0d0f14] px-4 py-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ef4444]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#f5a623]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#22c55e]/70" />
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              {TABS.find((t) => t.id === active)?.filename}
            </span>
          </div>

          <div className="flex gap-1 border-b border-border px-3 pt-3">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActive(tab.id)}
                className={`relative cursor-pointer rounded-t-md px-4 py-2 font-mono text-[13px] transition-colors ${
                  active === tab.id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab.label}
                {active === tab.id && (
                  <motion.div
                    layoutId="preview-tab-underline"
                    className="absolute inset-x-2 -bottom-px h-[2px] bg-primary"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="h-[340px] overflow-auto p-6">
            <pre
              key={active}
              className="animate-in fade-in slide-in-from-bottom-1 duration-200 font-mono text-[12.5px] leading-relaxed text-[#c7ccd6] whitespace-pre"
            >
              {SNIPPETS[active]}
            </pre>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
