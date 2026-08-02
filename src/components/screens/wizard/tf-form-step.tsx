"use client";

import { useWizardStore } from "@/lib/store";
import { COMPUTE_NAMES, DB_LABELS, AWS_REGIONS, INSTANCE_TYPES, K8S_VERSIONS } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Pill } from "@/components/pill";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { DbChoice, Environment } from "@/lib/types";

const DB_CHOICES: DbChoice[] = ["none", "postgresql", "mysql", "mongodb"];
const ENVIRONMENTS: Environment[] = ["production", "staging", "development"];

export function TfFormStep() {
  const compute = useWizardStore((s) => s.tfCompute);
  const form = useWizardStore((s) => s.tfForm);
  const updateTf = useWizardStore((s) => s.updateTf);

  const computeName = compute ? COMPUTE_NAMES[compute] : "";
  const showInstanceType = compute === "ec2" || compute === "eks";
  const showEcsFields = compute === "ecs";
  const showEksFields = compute === "eks";

  return (
    <div>
      <h2 className="text-[clamp(24px,3.4vw,32px)] font-extrabold mb-2">
        Configure your infrastructure
      </h2>
      <p className="text-muted-foreground mb-8">
        {computeName} on AWS, fill in the specifics.
      </p>

      <div className="flex flex-col gap-6">
        <div
          className="grid gap-5"
          style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}
        >
          <div className="flex flex-col gap-2">
            <Label>Project name</Label>
            <Input
              value={form.projectName}
              onChange={(e) => updateTf("projectName", e.target.value)}
              className="font-mono"
            />
          </div>
          <div className="flex flex-col gap-2">
            <Label>AWS region</Label>
            <Select
              value={form.region}
              onValueChange={(v) => v && updateTf("region", v)}
            >
              <SelectTrigger className="font-mono w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {AWS_REGIONS.map((r) => (
                  <SelectItem key={r} value={r} className="font-mono">
                    {r}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <Label>Port</Label>
            <Input
              value={form.port}
              onChange={(e) => updateTf("port", e.target.value)}
              className="font-mono"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label>Environment</Label>
          <div className="flex flex-wrap gap-2.5">
            {ENVIRONMENTS.map((env) => (
              <Pill
                key={env}
                label={env[0].toUpperCase() + env.slice(1)}
                active={form.environment === env}
                onClick={() => updateTf("environment", env)}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Label>Database</Label>
          <div className="flex flex-wrap gap-2.5">
            {DB_CHOICES.map((db) => (
              <Pill
                key={db}
                label={DB_LABELS[db]}
                active={form.database === db}
                onClick={() => updateTf("database", db)}
              />
            ))}
          </div>
          {form.database === "mongodb" && (
            <p className="text-[#8fa5f5] text-[13px] mt-1.5 mb-0 leading-relaxed">
              Mongo picked, we&apos;ll provision Amazon DocumentDB (Mongo-compatible)
              instead of self-managed Mongo.
            </p>
          )}
        </div>

        <div className="flex items-center gap-3">
          <Switch checked={form.redis} onCheckedChange={(v) => updateTf("redis", v)} />
          <span className="text-sm text-secondary-foreground">Add a Redis cache</span>
        </div>

        <div className="flex flex-col gap-2.5">
          <Label>Auto Scaling capacity</Label>
          <div
            className="grid gap-3.5"
            style={{ gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))" }}
          >
            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-muted-foreground">Min</span>
              <Input
                value={form.minCapacity}
                onChange={(e) => updateTf("minCapacity", e.target.value)}
                className="font-mono"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-muted-foreground">Desired</span>
              <Input
                value={form.desiredCapacity}
                onChange={(e) => updateTf("desiredCapacity", e.target.value)}
                className="font-mono"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="text-xs text-muted-foreground">Max</span>
              <Input
                value={form.maxCapacity}
                onChange={(e) => updateTf("maxCapacity", e.target.value)}
                className="font-mono"
              />
            </div>
          </div>
        </div>

        {showInstanceType && (
          <div className="flex flex-col gap-2">
            <Label>Instance type</Label>
            <div className="flex flex-wrap gap-2.5">
              {INSTANCE_TYPES.map((it) => (
                <Pill
                  key={it}
                  label={it}
                  active={form.instanceType === it}
                  onClick={() => updateTf("instanceType", it)}
                />
              ))}
            </div>
          </div>
        )}

        {showEcsFields && (
          <>
            <div
              className="grid gap-5"
              style={{ gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))" }}
            >
              <div className="flex flex-col gap-2">
                <Label>CPU units</Label>
                <Input
                  value={form.cpuUnits}
                  onChange={(e) => updateTf("cpuUnits", e.target.value)}
                  className="font-mono"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Memory (MB)</Label>
                <Input
                  value={form.memory}
                  onChange={(e) => updateTf("memory", e.target.value)}
                  className="font-mono"
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Label>
                Container image URI{" "}
                <span className="text-muted-foreground font-normal">(optional)</span>
              </Label>
              <Input
                value={form.containerImageUri}
                onChange={(e) => updateTf("containerImageUri", e.target.value)}
                placeholder="123456789.dkr.ecr.us-east-1.amazonaws.com/my-app:latest"
                className="font-mono text-[13px]"
              />
            </div>
          </>
        )}

        {showEksFields && (
          <div className="flex flex-col gap-2 max-w-[200px]">
            <Label>Kubernetes version</Label>
            <Select
              value={form.k8sVersion}
              onValueChange={(v) => v && updateTf("k8sVersion", v)}
            >
              <SelectTrigger className="font-mono w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {K8S_VERSIONS.map((v) => (
                  <SelectItem key={v} value={v} className="font-mono">
                    {v}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
    </div>
  );
}
