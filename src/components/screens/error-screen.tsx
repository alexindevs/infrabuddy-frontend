"use client";

import { useWizardStore } from "@/lib/store";
import { AlertTriangle } from "lucide-react";

interface ErrorScreenProps {
  onRetry: () => void;
  isPending: boolean;
}

export function ErrorScreen({ onRetry, isPending }: ErrorScreenProps) {
  const errorMessage = useWizardStore((s) => s.errorMessage);
  const setScreen = useWizardStore((s) => s.setScreen);

  return (
    <div className="flex min-h-screen items-center justify-center px-6 text-center">
      <div className="max-w-[480px]">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-destructive bg-destructive/10 text-[#f87171]">
          <AlertTriangle className="h-5 w-5" />
        </div>
        <h2 className="mb-2.5 text-[clamp(22px,3vw,28px)] font-extrabold">
          That didn&apos;t go through
        </h2>
        <p className="mb-8 leading-relaxed text-muted-foreground">
          {errorMessage ||
            "Something broke while we were assembling your files. Nothing you entered was lost, your answers are still right where you left them."}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={onRetry}
            disabled={isPending}
            className="cursor-pointer rounded-lg bg-primary px-7 py-3.5 text-[15px] font-bold text-primary-foreground transition-colors hover:bg-[#5578e8] disabled:opacity-60"
          >
            Try again
          </button>
          <button
            onClick={() => setScreen("review")}
            className="cursor-pointer rounded-lg border border-[#2a2e38] bg-transparent px-7 py-3.5 text-[15px] font-semibold text-[#c7ccd6] transition-colors hover:border-primary"
          >
            Back to review
          </button>
        </div>
      </div>
    </div>
  );
}
