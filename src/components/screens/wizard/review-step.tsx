"use client";

import { useWizardStore } from "@/lib/store";
import { STACK_NAMES, COMPUTE_NAMES, DB_LABELS, COMPILED_STACKS } from "@/lib/constants";
import type { ReviewSection } from "@/lib/types";

export function ReviewStep() {
  const store = useWizardStore();
  const { path, stack, infra, dockerForm, ghForm, tfCompute, tfForm, goTo } = store;

  const stackName = stack ? STACK_NAMES[stack] : "";
  const computeName = tfCompute ? COMPUTE_NAMES[tfCompute] : "";
  const showSshExtra =
    ghForm.sshDeploy && !ghForm.buildPush && !!stack && COMPILED_STACKS.includes(stack);

  const sections: ReviewSection[] = [
    {
      title: "Path",
      editTarget: "path",
      rows: [
        {
          label: "Track",
          value:
            path === "cloud"
              ? "Provision cloud infrastructure"
              : "Scaffold app infrastructure",
        },
      ],
    },
  ];

  if (path !== "cloud") {
    sections.push({
      title: "Stack",
      editTarget: "stack",
      rows: [{ label: "Framework", value: stackName }],
    });
    sections.push({
      title: "What to generate",
      editTarget: "infra",
      rows: [
        { label: "Docker", value: infra.docker ? "Yes" : "No" },
        { label: "CI Pipeline", value: infra.gh ? "Yes" : "No" },
      ],
    });

    if (infra.docker) {
      const dockerRows = [
        { label: "Project name", value: dockerForm.projectName },
        { label: "Port", value: dockerForm.port },
        { label: "Database", value: DB_LABELS[dockerForm.database] },
        { label: "Redis cache", value: dockerForm.redis ? "Yes" : "No" },
      ];
      if (stack === "node") dockerRows.push({ label: "App type", value: dockerForm.appType.toUpperCase() });
      if (stack === "fastapi")
        dockerRows.push(
          { label: "Poetry", value: dockerForm.poetry ? "Yes" : "No" },
          { label: "Runner", value: dockerForm.runner },
          { label: "App path", value: dockerForm.appPath },
        );
      if (stack === "flask")
        dockerRows.push(
          { label: "Poetry", value: dockerForm.poetry ? "Yes" : "No" },
          { label: "Runners", value: dockerForm.runners.join(", ") },
        );
      if (stack === "java")
        dockerRows.push(
          {
            label: "Build tool",
            value: dockerForm.buildTool[0].toUpperCase() + dockerForm.buildTool.slice(1),
          },
          { label: "Distroless image", value: dockerForm.distroless ? "Yes" : "No" },
        );
      sections.push({ title: "Docker config", editTarget: "dockerform", rows: dockerRows });
    }

    if (infra.gh) {
      const ghRows = [];
      if (!infra.docker) {
        ghRows.push({ label: "Project name", value: dockerForm.projectName });
      }
      ghRows.push(
        {
          label: "CI provider",
          value: ghForm.ciProvider === "circleci" ? "CircleCI" : "GitHub Actions",
        },
        { label: "Build & push image", value: ghForm.buildPush ? "Yes" : "No" },
        { label: "SSH deploy", value: ghForm.sshDeploy ? "Yes" : "No" },
      );
      if (showSshExtra)
        ghRows.push(
          { label: "Deploy path", value: ghForm.deployPath },
          { label: "Service user", value: ghForm.serviceUser },
        );
      sections.push({ title: "CI/CD config", editTarget: "ghform", rows: ghRows });
    }
  } else {
    sections.push({
      title: "Compute",
      editTarget: "tfcompute",
      rows: [{ label: "Type", value: computeName }],
    });

    const tfRows = [
      { label: "Project name", value: tfForm.projectName },
      { label: "Region", value: tfForm.region },
      { label: "Environment", value: tfForm.environment },
      { label: "Port", value: tfForm.port },
      {
        label: "Database",
        value:
          tfForm.database === "mongodb"
            ? "DocumentDB (Mongo-compatible)"
            : DB_LABELS[tfForm.database],
      },
      { label: "Redis cache", value: tfForm.redis ? "Yes" : "No" },
      {
        label: "Capacity (min/desired/max)",
        value: `${tfForm.minCapacity} / ${tfForm.desiredCapacity} / ${tfForm.maxCapacity}`,
      },
    ];
    if (tfCompute === "ec2" || tfCompute === "eks")
      tfRows.push({ label: "Instance type", value: tfForm.instanceType });
    if (tfCompute === "ecs")
      tfRows.push(
        { label: "CPU units", value: tfForm.cpuUnits },
        { label: "Memory (MB)", value: tfForm.memory },
        { label: "Container image", value: tfForm.containerImageUri || "Built in CI" },
      );
    if (tfCompute === "eks")
      tfRows.push({ label: "Kubernetes version", value: tfForm.k8sVersion });

    sections.push({ title: "Terraform config", editTarget: "tfform", rows: tfRows });
  }

  return (
    <div>
      <h2 className="text-[clamp(24px,3.4vw,32px)] font-extrabold mb-2">
        Double-check everything
      </h2>
      <p className="text-muted-foreground mb-8">
        Here&apos;s what we&apos;ve got. Click edit on anything that needs a tweak.
      </p>
      <div className="flex flex-col gap-4">
        {sections.map((sec) => (
          <div
            key={sec.title}
            className="rounded-xl border border-[#1e2129] bg-[#101218] px-[22px] py-5"
          >
            <div className="flex items-center justify-between mb-3.5">
              <span className="font-bold text-[15px]">{sec.title}</span>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  goTo(sec.editTarget);
                }}
                className="text-[13px]"
              >
                Edit
              </a>
            </div>
            <div className="flex flex-col gap-2">
              {sec.rows.map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between gap-5 text-sm"
                >
                  <span className="text-muted-foreground">{row.label}</span>
                  <span className="font-mono text-foreground">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
