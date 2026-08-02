"use client";

import { useWizardStore } from "@/lib/store";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { PathStep } from "./path-step";
import { StackStep } from "./stack-step";
import { InfraStep } from "./infra-step";
import { DockerFormStep } from "./docker-form-step";
import { GhFormStep } from "./gh-form-step";
import { TfComputeStep } from "./tf-compute-step";
import { TfFormStep } from "./tf-form-step";
import { ReviewStep } from "./review-step";

interface WizardShellProps {
  onGenerate: () => void;
  isPending: boolean;
}

export function WizardShell({ onGenerate, isPending }: WizardShellProps) {
  const screen = useWizardStore((s) => s.screen);
  const getOrder = useWizardStore((s) => s.getOrder);
  const goBack = useWizardStore((s) => s.back);
  const goNext = useWizardStore((s) => s.next);

  const order = getOrder();
  const idx = order.indexOf(screen);
  const showNext = !["path", "stack", "tfcompute"].includes(screen);
  const isReview = screen === "review";

  function handleNext() {
    if (isReview) {
      onGenerate();
    } else {
      goNext();
    }
  }

  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 pt-8 sm:pt-12 pb-[100px]">
      <div className="flex items-center justify-between gap-4 mb-10 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-primary rounded-[3px]" />
          <span className="font-mono text-[13px] tracking-[0.1em] text-muted-foreground uppercase">
            InfraBuddy
          </span>
        </div>
        <div className="flex items-center gap-3.5">
          <div className="flex gap-1.5">
            {order.map((name, i) => (
              <div
                key={name}
                className={cn(
                  "w-2 h-2 rounded-full",
                  i <= idx ? "bg-primary" : "bg-border opacity-50",
                )}
              />
            ))}
          </div>
          <span className="font-mono text-xs text-[#5b6272]">
            STEP {idx + 1}/{order.length}
          </span>
        </div>
      </div>

      {screen === "path" && <PathStep />}
      {screen === "stack" && <StackStep />}
      {screen === "infra" && <InfraStep />}
      {screen === "dockerform" && <DockerFormStep />}
      {screen === "ghform" && <GhFormStep />}
      {screen === "tfcompute" && <TfComputeStep />}
      {screen === "tfform" && <TfFormStep />}
      {screen === "review" && <ReviewStep />}

      <div className="flex items-center justify-between mt-12 pt-6 border-t border-[#1a1c23]">
        <button
          onClick={goBack}
          className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-transparent px-[22px] py-3 text-sm font-semibold text-muted-foreground transition-colors hover:border-primary hover:text-foreground cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        {showNext && (
          <button
            onClick={handleNext}
            disabled={isPending}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-[26px] py-3 text-sm font-bold text-primary-foreground transition-colors hover:bg-[#5578e8] disabled:opacity-60 cursor-pointer"
          >
            {isReview ? "Generate infrastructure" : "Continue"}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
