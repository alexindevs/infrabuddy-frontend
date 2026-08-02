"use client";

import { useWizardStore } from "@/lib/store";
import { useGenerateMutation } from "@/lib/api";
import { LandingScreen } from "@/components/screens/landing-screen";
import { GeneratingScreen } from "@/components/screens/generating-screen";
import { ResultScreen } from "@/components/screens/result-screen";
import { ErrorScreen } from "@/components/screens/error-screen";
import { WizardShell } from "@/components/screens/wizard/wizard-shell";

const APP_GEN_MESSAGES = [
  "Writing Dockerfile...",
  "Setting up the base image...",
  "Configuring GitHub Actions workflow...",
  "Wiring environment variables...",
  "Bundling README...",
  "Zipping it all up...",
];

const CLOUD_GEN_MESSAGES = [
  "Generating Terraform modules...",
  "Wiring up the VPC and networking...",
  "Configuring the compute layer...",
  "Writing variables and outputs...",
  "Bundling README...",
  "Zipping it all up...",
];

export default function Home() {
  const screen = useWizardStore((s) => s.screen);
  const path = useWizardStore((s) => s.path);
  const stack = useWizardStore((s) => s.stack);
  const infra = useWizardStore((s) => s.infra);
  const dockerForm = useWizardStore((s) => s.dockerForm);
  const ghForm = useWizardStore((s) => s.ghForm);
  const tfCompute = useWizardStore((s) => s.tfCompute);
  const tfForm = useWizardStore((s) => s.tfForm);
  const setScreen = useWizardStore((s) => s.setScreen);
  const setGenMessages = useWizardStore((s) => s.setGenMessages);
  const setResult = useWizardStore((s) => s.setResult);
  const setError = useWizardStore((s) => s.setError);

  // Owned here (not in a screen component) because this is the only component
  // that stays mounted across the review -> generating -> result/error
  // transition. A mutation started by a component that then unmounts loses
  // its onSuccess/onError callbacks in TanStack Query.
  const mutation = useGenerateMutation();

  function handleGenerate() {
    setGenMessages(path === "cloud" ? CLOUD_GEN_MESSAGES : APP_GEN_MESSAGES);
    setScreen("generating");
    mutation.mutate(
      { path: path!, stack, infra, dockerForm, ghForm, tfCompute, tfForm },
      {
        onSuccess: (data) => setResult(data),
        onError: (err) =>
          setError(err instanceof Error ? err.message : "Something went wrong"),
      },
    );
  }

  if (screen === "landing") return <LandingScreen />;
  if (screen === "generating") return <GeneratingScreen />;
  if (screen === "result") return <ResultScreen />;
  if (screen === "error")
    return <ErrorScreen onRetry={handleGenerate} isPending={mutation.isPending} />;

  return <WizardShell onGenerate={handleGenerate} isPending={mutation.isPending} />;
}
