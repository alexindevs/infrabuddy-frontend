"use client";

import { useWizardStore } from "@/lib/store";
import { toAbsoluteDownloadUrl } from "@/lib/api";
import { COMPILED_STACKS } from "@/lib/constants";
import { Check, FileCode } from "lucide-react";

function buildFileTree(state: {
  path: string | null;
  infra: { docker: boolean; gh: boolean };
  stack: string | null;
  tfCompute: string | null;
  ghForm: { sshDeploy: boolean; buildPush: boolean };
  tfForm: { database: string; redis: boolean };
}): string[] {
  if (state.path === "cloud") {
    const files = [
      "terraform/versions.tf",
      "terraform/provider.tf",
      "terraform/variables.tf",
      "terraform/vpc.tf",
      "terraform/outputs.tf",
    ];
    if (state.tfCompute === "ec2") {
      files.push("terraform/ec2.tf", "terraform/cloudwatch.tf", "terraform/userdata.sh");
    } else if (state.tfCompute === "ecs") {
      files.push("terraform/ecs.tf", "terraform/cloudwatch.tf");
    } else if (state.tfCompute === "eks") {
      files.push("terraform/eks.tf", "terraform/alb-controller-policy.json");
    }
    if (state.tfForm.database === "mongodb") files.push("terraform/documentdb.tf");
    else if (state.tfForm.database !== "none") files.push("terraform/rds.tf");
    if (state.tfForm.redis) files.push("terraform/redis.tf");
    files.push("terraform/README.md");
    return files;
  }

  const files: string[] = [];
  if (state.infra.docker) {
    files.push("docker/Dockerfile", "docker/compose.yml");
    if (state.stack === "node" || state.stack === "fastapi" || state.stack === "flask") {
      files.push("docker/nginx.conf");
    }
  }
  if (state.infra.gh) {
    files.push(
      state.stack === "java" ? ".github/workflows/java.yml" : ".github/workflows/ci.yml",
    );
    const compiled = !!state.stack && COMPILED_STACKS.includes(state.stack as never);
    if (state.ghForm.sshDeploy && !state.ghForm.buildPush && compiled) {
      files.push(`systemd/{project-name}.service`);
    }
  }
  files.push("README.md");
  return files;
}

export function ResultScreen() {
  const result = useWizardStore((s) => s.result);
  const startOver = useWizardStore((s) => s.startOver);
  const path = useWizardStore((s) => s.path);
  const infra = useWizardStore((s) => s.infra);
  const stack = useWizardStore((s) => s.stack);
  const tfCompute = useWizardStore((s) => s.tfCompute);
  const ghForm = useWizardStore((s) => s.ghForm);
  const tfForm = useWizardStore((s) => s.tfForm);

  const fileTree = buildFileTree({ path, infra, stack, tfCompute, ghForm, tfForm });
  const downloadHref = result ? toAbsoluteDownloadUrl(result.downloadUrl) : "#";

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-[560px] text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-primary bg-primary/15 text-[#8fa5f5]">
          <Check className="h-6 w-6" />
        </div>
        <h2 className="mb-2.5 text-[clamp(24px,3.4vw,32px)] font-extrabold">
          Done. Your infrastructure is ready
        </h2>
        <p className="mb-8 text-muted-foreground">Everything&apos;s zipped up and waiting.</p>
        <a
          href={downloadHref}
          className="mb-9 inline-block cursor-pointer rounded-lg bg-primary px-[34px] py-[15px] text-base font-bold text-primary-foreground transition-colors hover:bg-[#5578e8]"
        >
          Download zip
        </a>
        <div className="rounded-[10px] border border-[#1e2129] bg-[#101218] p-5 text-left">
          <div className="mb-3 font-mono text-xs uppercase tracking-[0.08em] text-[#5b6272]">
            What&apos;s inside
          </div>
          <div className="flex flex-col gap-1.5">
            {fileTree.map((f) => (
              <div key={f} className="flex items-center gap-2 font-mono text-[13px] text-[#c7ccd6]">
                <FileCode className="h-3.5 w-3.5 shrink-0 text-[#5b6272]" />
                {f}
              </div>
            ))}
          </div>
        </div>
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            startOver();
          }}
          className="mt-7 inline-block text-sm"
        >
          Start a new one
        </a>
      </div>
    </div>
  );
}
