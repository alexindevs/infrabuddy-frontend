"use client";

import { useWizardStore } from "@/lib/store";
import { STACK_NAMES, DB_LABELS } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Pill } from "@/components/pill";
import type { DbChoice } from "@/lib/types";

const DB_CHOICES: DbChoice[] = ["none", "postgresql", "mysql", "mongodb"];
const RUNNERS = ["gunicorn", "uwsgi", "flask run"];

export function DockerFormStep() {
  const stack = useWizardStore((s) => s.stack);
  const form = useWizardStore((s) => s.dockerForm);
  const updateDocker = useWizardStore((s) => s.updateDocker);
  const toggleFlaskRunner = useWizardStore((s) => s.toggleFlaskRunner);

  const stackName = stack ? STACK_NAMES[stack] : "";

  return (
    <div>
      <h2 className="text-[clamp(24px,3.4vw,32px)] font-extrabold mb-2">
        Configure your Docker setup
      </h2>
      <p className="text-muted-foreground mb-8">
        A few {stackName} specifics, then the usual suspects.
      </p>

      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <Label>Project name</Label>
          <Input
            value={form.projectName}
            onChange={(e) => updateDocker("projectName", e.target.value)}
            className="font-mono"
          />
        </div>

        <div className="flex flex-col gap-2 max-w-[200px]">
          <Label>Port</Label>
          <Input
            value={form.port}
            onChange={(e) => updateDocker("port", e.target.value)}
            className="font-mono"
          />
        </div>

        <div className="flex flex-col gap-2">
          <Label>Database</Label>
          <div className="flex flex-wrap gap-2.5">
            {DB_CHOICES.map((db) => (
              <Pill
                key={db}
                label={DB_LABELS[db]}
                active={form.database === db}
                onClick={() => updateDocker("database", db)}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Switch
            checked={form.redis}
            onCheckedChange={(v) => updateDocker("redis", v)}
          />
          <span className="text-sm text-secondary-foreground">Add a Redis cache</span>
        </div>

        {stack === "node" && (
          <div className="flex flex-col gap-2">
            <Label>App type</Label>
            <div className="flex gap-2.5">
              {(["api", "spa"] as const).map((t) => (
                <Pill
                  key={t}
                  label={t.toUpperCase()}
                  active={form.appType === t}
                  onClick={() => updateDocker("appType", t)}
                />
              ))}
            </div>
          </div>
        )}

        {stack === "fastapi" && (
          <>
            <div className="flex items-center gap-3">
              <Switch
                checked={form.poetry}
                onCheckedChange={(v) => updateDocker("poetry", v)}
              />
              <span className="text-sm text-secondary-foreground">
                Manage dependencies with Poetry
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Runner</Label>
              <div className="flex flex-wrap gap-2.5">
                {(["uvicorn", "gunicorn", "pip"] as const).map((r) => (
                  <Pill
                    key={r}
                    label={r}
                    active={form.runner === r}
                    onClick={() => updateDocker("runner", r)}
                  />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label>App path</Label>
              <Input
                value={form.appPath}
                onChange={(e) => updateDocker("appPath", e.target.value)}
                className="font-mono"
              />
            </div>
          </>
        )}

        {stack === "flask" && (
          <>
            <div className="flex items-center gap-3">
              <Switch
                checked={form.poetry}
                onCheckedChange={(v) => updateDocker("poetry", v)}
              />
              <span className="text-sm text-secondary-foreground">
                Manage dependencies with Poetry
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Runners (pick any)</Label>
              <div className="flex flex-wrap gap-2.5">
                {RUNNERS.map((r) => (
                  <Pill
                    key={r}
                    label={r}
                    active={form.runners.includes(r)}
                    onClick={() => toggleFlaskRunner(r)}
                  />
                ))}
              </div>
            </div>
          </>
        )}

        {stack === "java" && (
          <>
            <div className="flex flex-col gap-2">
              <Label>Build tool</Label>
              <div className="flex gap-2.5">
                {(["maven", "gradle"] as const).map((t) => (
                  <Pill
                    key={t}
                    label={t[0].toUpperCase() + t.slice(1)}
                    active={form.buildTool === t}
                    onClick={() => updateDocker("buildTool", t)}
                  />
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={form.distroless}
                onCheckedChange={(v) => updateDocker("distroless", v)}
              />
              <span className="text-sm text-secondary-foreground">
                Use a distroless base image
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
