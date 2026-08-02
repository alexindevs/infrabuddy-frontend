"use client";

import { useWizardStore } from "@/lib/store";

export function LandingScreen() {
  const goTo = useWizardStore((s) => s.goTo);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20 text-center sm:px-10">
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 20%, rgba(65,105,225,0.14), transparent 55%)",
        }}
      />
      <div className="relative mb-7 flex items-center gap-2.5">
        <div className="h-3.5 w-3.5 rounded-[4px] bg-primary" />
        <span className="font-mono text-sm tracking-[0.12em] text-muted-foreground uppercase">
          InfraBuddy
        </span>
      </div>
      <h1 className="relative max-w-[820px] text-[clamp(32px,5.5vw,64px)] font-extrabold leading-[1.08]">
        Software Infrastructure, without the stress.
      </h1>
      <p className="relative mt-5 mb-10 max-w-[560px] text-[clamp(16px,1.6vw,20px)] leading-relaxed text-muted-foreground">
        Answer a handful of questions about your stack and walk away with a Dockerfile, a
        CI/CD pipeline, or a full Terraform setup, zipped up and ready to deploy.
      </p>
      <button
        onClick={() => goTo("path")}
        className="relative cursor-pointer rounded-lg bg-primary px-9 py-4 text-[17px] font-bold text-primary-foreground shadow-[0_8px_24px_rgba(65,105,225,0.35)] transition-colors hover:bg-[#5578e8]"
      >
        Start scaffolding
      </button>
      <div className="relative mt-14 flex flex-wrap justify-center gap-7 font-mono text-[13px] text-[#5b6272]">
        <span>Docker</span>
        <span>&middot;</span>
        <span>GitHub Actions</span>
        <span>&middot;</span>
        <span>Terraform</span>
      </div>
    </div>
  );
}
