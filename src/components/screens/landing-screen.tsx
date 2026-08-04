"use client";

import { motion } from "motion/react";
import { useWizardStore } from "@/lib/store";
import { OutputPreviewSection } from "@/components/screens/landing/output-preview-section";
import { StacksSection } from "@/components/screens/landing/stacks-section";
import { HowItWorksSection } from "@/components/screens/landing/how-it-works-section";
import { DifferentiatorsSection } from "@/components/screens/landing/differentiators-section";
import { FooterSection } from "@/components/screens/landing/footer-section";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function LandingScreen() {
  const goTo = useWizardStore((s) => s.goTo);

  return (
    <div className="relative">
      <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-20 text-center sm:px-10">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 20%, rgba(65,105,225,0.14), transparent 55%)",
          }}
        />
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.09, delayChildren: 0.05 }}
          className="contents"
        >
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-7 flex items-center gap-2.5"
          >
            <div className="h-3.5 w-3.5 rounded-[4px] bg-primary" />
            <span className="font-mono text-sm tracking-[0.12em] text-muted-foreground uppercase">
              InfraBuddy
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-[820px] text-[clamp(32px,5.5vw,64px)] font-extrabold leading-[1.08]"
          >
            Software Infrastructure, without the stress.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-5 mb-10 max-w-[560px] text-[clamp(16px,1.6vw,20px)] leading-relaxed text-muted-foreground"
          >
            Answer a handful of questions about your stack and walk away with a Dockerfile, a
            CI/CD pipeline, or a full Terraform setup, zipped up and ready to deploy.
          </motion.p>
          <motion.button
            variants={fadeUp}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => goTo("path")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="relative cursor-pointer rounded-lg bg-primary px-9 py-4 text-[17px] font-bold text-primary-foreground shadow-[0_8px_24px_rgba(65,105,225,0.35)] transition-colors hover:bg-[#5578e8]"
          >
            Start scaffolding
          </motion.button>
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative mt-14 flex flex-wrap justify-center gap-7 font-mono text-[13px] text-[#5b6272]"
          >
            <span>Docker</span>
            <span>&middot;</span>
            <span>CI/CD</span>
            <span>&middot;</span>
            <span>Terraform</span>
          </motion.div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-10 flex flex-col items-center gap-2 text-[#5b6272]"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.12em]">Scroll</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.div>
      </div>

      <OutputPreviewSection />
      <StacksSection />
      <HowItWorksSection />
      <DifferentiatorsSection />
      <FooterSection />
    </div>
  );
}
