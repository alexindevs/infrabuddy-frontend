"use client";

import { useWizardStore } from "@/lib/store";
import { STACK_NAMES, COMPILED_STACKS } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Pill } from "@/components/pill";
import type { CiProvider } from "@/lib/types";

const PROVIDERS: Array<{ id: CiProvider; label: string }> = [
  { id: "github-actions", label: "GitHub Actions" },
  { id: "circleci", label: "CircleCI" },
];

export function GhFormStep() {
  const stack = useWizardStore((s) => s.stack);
  const infra = useWizardStore((s) => s.infra);
  const dockerForm = useWizardStore((s) => s.dockerForm);
  const form = useWizardStore((s) => s.ghForm);
  const updateGh = useWizardStore((s) => s.updateGh);
  const updateDocker = useWizardStore((s) => s.updateDocker);

  const stackName = stack ? STACK_NAMES[stack] : "";
  const showSshExtra =
    form.sshDeploy && !form.buildPush && !!stack && COMPILED_STACKS.includes(stack);

  // Project name only lives on the Docker step's form. If Docker wasn't
  // selected, this is the only place left to collect it.
  const needsProjectNameField = !infra.docker;

  return (
    <div>
      <h2 className="text-[clamp(24px,3.4vw,32px)] font-extrabold mb-2">
        Set up your pipeline
      </h2>
      <p className="text-muted-foreground mb-8">
        CI/CD, configured for how you actually ship.
      </p>

      <div className="flex flex-col gap-[22px]">
        {needsProjectNameField && (
          <div className="flex flex-col gap-2">
            <Label>Project name</Label>
            <Input
              value={dockerForm.projectName}
              onChange={(e) => updateDocker("projectName", e.target.value)}
              className="font-mono"
            />
          </div>
        )}

        <div className="flex flex-col gap-2">
          <Label>CI provider</Label>
          <div className="flex flex-wrap gap-2.5">
            {PROVIDERS.map((p) => (
              <Pill
                key={p.id}
                label={p.label}
                active={form.ciProvider === p.id}
                onClick={() => updateGh("ciProvider", p.id)}
              />
            ))}
          </div>
        </div>

        <div
          className="flex items-center justify-between gap-3 cursor-pointer rounded-xl border border-[#1e2129] bg-[#101218] px-5 py-[18px]"
          onClick={() => updateGh("buildPush", !form.buildPush)}
        >
          <div>
            <div className="font-bold text-[15px] mb-1">
              Build and push a Docker image in CI
            </div>
            <div className="text-muted-foreground text-[13px]">
              Builds the image on every push and pushes it to your registry.
            </div>
          </div>
          <Switch checked={form.buildPush} onCheckedChange={(v) => updateGh("buildPush", v)} />
        </div>

        <div
          className="flex items-center justify-between gap-3 cursor-pointer rounded-xl border border-[#1e2129] bg-[#101218] px-5 py-[18px]"
          onClick={() => updateGh("sshDeploy", !form.sshDeploy)}
        >
          <div>
            <div className="font-bold text-[15px] mb-1">Enable SSH deployment</div>
            <div className="text-muted-foreground text-[13px]">
              SSHes into your box after a successful build and rolls out the new version.
            </div>
          </div>
          <Switch checked={form.sshDeploy} onCheckedChange={(v) => updateGh("sshDeploy", v)} />
        </div>

        {showSshExtra && (
          <div className="border-l-2 border-primary pl-5 flex flex-col gap-5">
            <p className="text-[#8fa5f5] text-[13px] leading-relaxed m-0">
              Since {stackName} compiles to a binary, these deploys configure a systemd
              service on the box, not PM2.
            </p>
            <div className="flex flex-col gap-2">
              <Label>Deploy path</Label>
              <Input
                value={form.deployPath}
                onChange={(e) => updateGh("deployPath", e.target.value)}
                className="font-mono"
              />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Service user</Label>
              <Input
                value={form.serviceUser}
                onChange={(e) => updateGh("serviceUser", e.target.value)}
                className="font-mono"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
