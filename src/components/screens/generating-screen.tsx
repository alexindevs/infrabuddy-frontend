"use client";

import { useEffect, useState } from "react";
import { useWizardStore } from "@/lib/store";
import { Loader2 } from "lucide-react";

export function GeneratingScreen() {
  const messages = useWizardStore((s) => s.genMessages);
  const [progress, setProgress] = useState(6);
  const [messageIdx, setMessageIdx] = useState(0);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((p) => (p >= 90 ? 90 : p + Math.random() * 10 + 4));
    }, 450);
    return () => clearInterval(progressTimer);
  }, []);

  useEffect(() => {
    if (messages.length < 2) return;
    const messageTimer = setInterval(() => {
      setMessageIdx((i) => Math.min(i + 1, messages.length - 1));
    }, 1400);
    return () => clearInterval(messageTimer);
  }, [messages.length]);

  const list = messages.length ? messages : ["Getting started..."];

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <Loader2 className="mb-8 h-14 w-14 animate-spin text-primary" strokeWidth={2} />
      <h2 className="mb-3 text-[clamp(22px,3vw,30px)] font-extrabold">
        Putting it together&hellip;
      </h2>
      <p className="mb-8 min-h-[22px] animate-pulse font-mono text-[15px] text-[#8fa5f5]">
        {list[messageIdx]}
      </p>
      <div className="h-2 w-[min(420px,80vw)] overflow-hidden rounded-full bg-[#181a21]">
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
