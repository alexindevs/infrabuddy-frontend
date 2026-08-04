"use client";

import { Reveal } from "@/components/motion/reveal";
import { useWizardStore } from "@/lib/store";

function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.4 7.86 10.93.58.1.79-.25.79-.56 0-.27-.01-1.17-.02-2.13-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.69-1.28-1.69-1.04-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.78 2.7 1.26 3.36.97.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a10.9 10.9 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.56A10.99 10.99 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

export function FooterSection() {
  const goTo = useWizardStore((s) => s.goTo);

  return (
    <footer className="relative mx-auto max-w-[1000px] px-6 py-20 sm:px-10">
      <Reveal className="flex flex-col items-center gap-8 rounded-2xl border border-border bg-card px-8 py-14 text-center">
        <h2 className="text-[clamp(22px,2.6vw,30px)] font-extrabold">
          Ready to skip the boilerplate?
        </h2>
        <button
          onClick={() => goTo("path")}
          className="cursor-pointer rounded-lg bg-primary px-9 py-4 text-[17px] font-bold text-primary-foreground shadow-[0_8px_24px_rgba(65,105,225,0.35)] transition-colors hover:bg-[#5578e8]"
        >
          Start scaffolding
        </button>
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-2 font-mono text-xs text-muted-foreground">
          <a
            href="https://github.com/alexindevs/infrabuddy"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <GithubMark className="h-3.5 w-3.5" />
            infrabuddy
          </a>
          <span>&middot;</span>
          <a
            href="https://github.com/alexindevs/infrabuddy-frontend"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
          >
            <GithubMark className="h-3.5 w-3.5" />
            infrabuddy-frontend
          </a>
          <span>&middot;</span>
          <a
            href="https://github.com/alexindevs"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            Built by @alexindevs
          </a>
        </div>
      </Reveal>
    </footer>
  );
}
