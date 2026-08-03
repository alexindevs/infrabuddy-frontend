import { useMutation } from "@tanstack/react-query";
import {
  API_BASE_URL,
  STACK_ROUTES,
  STACK_OPTION_VALUES,
} from "./constants";
import type {
  DockerFormState,
  GhFormState,
  TfFormState,
  StackId,
  ComputeId,
  GenerateResult,
} from "./types";

interface GenerateArgs {
  path: "app" | "cloud";
  stack: StackId | null;
  infra: { docker: boolean; gh: boolean };
  dockerForm: DockerFormState;
  ghForm: GhFormState;
  tfCompute: ComputeId | null;
  tfForm: TfFormState;
}

function buildDockerAnswers(stack: StackId, form: DockerFormState) {
  const base = {
    project_name: form.projectName,
    port: Number(form.port) || 0,
    db_choice: form.database,
    include_cache: form.redis,
  };

  switch (stack) {
    case "node":
      return { ...base, app_type: form.appType };
    case "fastapi":
      return {
        ...base,
        use_poetry: form.poetry,
        use_uvicorn: form.runner === "uvicorn",
        use_gunicorn: form.runner === "gunicorn",
        use_pip_runner: form.runner === "pip",
        app_path: form.appPath,
        include_db: form.database !== "none",
      };
    case "flask":
      return {
        ...base,
        use_poetry: form.poetry,
        use_gunicorn: form.runners.includes("gunicorn"),
        use_uwsgi: form.runners.includes("uwsgi"),
        use_flask_run: form.runners.includes("flask run"),
      };
    case "java":
      return {
        ...base,
        build_tool: form.buildTool,
        use_distroless: form.distroless,
      };
    case "go":
    case "rust":
    default:
      return base;
  }
}

function buildGhActionsAnswers(
  stack: StackId,
  projectName: string,
  ghForm: GhFormState,
  dockerForm: DockerFormState,
) {
  const base = {
    project_name: projectName,
    is_dockerized: ghForm.buildPush,
    deploy_ssh: ghForm.sshDeploy,
    ci_provider: ghForm.ciProvider,
  };

  const compiled = stack === "go" || stack === "rust" || stack === "java";
  const withDeploy = compiled
    ? { deploy_path: ghForm.deployPath, service_user: ghForm.serviceUser }
    : {};

  switch (stack) {
    case "node":
      return { ...base, node_version: "20" };
    case "fastapi":
      return { ...base, python_version: "3.13", use_poetry: dockerForm.poetry };
    case "flask":
      return {
        ...base,
        port: Number(dockerForm.port) || 0,
        use_poetry: dockerForm.poetry,
        use_gunicorn: dockerForm.runners.includes("gunicorn"),
        use_uwsgi: dockerForm.runners.includes("uwsgi"),
        use_flask_run: dockerForm.runners.includes("flask run"),
      };
    case "java":
      return { ...base, build_tool: dockerForm.buildTool, ...withDeploy };
    case "go":
    case "rust":
      return { ...base, ...withDeploy };
    default:
      return base;
  }
}

function buildTerraformPayload(compute: ComputeId, form: TfFormState) {
  const payload: Record<string, unknown> = {
    project_name: form.projectName,
    aws_region: form.region,
    environment: form.environment,
    compute_type: compute,
    port: Number(form.port) || 0,
    db_choice: form.database,
    include_cache: form.redis,
    min_size: Number(form.minCapacity) || 1,
    max_size: Number(form.maxCapacity) || 3,
    desired_capacity: Number(form.desiredCapacity) || 1,
  };

  if (compute === "ec2" || compute === "eks") {
    payload.instance_type = form.instanceType;
  }
  if (compute === "ecs") {
    payload.ecs_cpu = Number(form.cpuUnits) || 256;
    payload.ecs_memory = Number(form.memory) || 512;
    if (form.containerImageUri) payload.container_image = form.containerImageUri;
  }
  if (compute === "eks") {
    payload.cluster_version = form.k8sVersion;
  }

  return payload;
}

async function postJson<T>(url: string, body: unknown): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    throw new Error(
      `Couldn't reach the InfraBuddy API at ${API_BASE_URL}. Check that it's running and reachable.`,
    );
  }
  if (!res.ok) {
    throw new Error(`Generation failed (${res.status})`);
  }
  return res.json();
}

async function generateInfrastructure(args: GenerateArgs): Promise<GenerateResult> {
  if (args.path === "cloud") {
    if (!args.tfCompute) throw new Error("No compute type selected");
    const body = { config: buildTerraformPayload(args.tfCompute, args.tfForm) };
    return postJson<GenerateResult>(`${API_BASE_URL}/terraform/generate`, body);
  }

  if (!args.stack) throw new Error("No stack selected");

  const infrastructures: string[] = [];
  if (args.infra.docker) infrastructures.push("docker");
  if (args.infra.gh) infrastructures.push("github-actions");

  const config: Record<string, unknown> = {};
  if (args.infra.docker) {
    config.docker = buildDockerAnswers(args.stack, args.dockerForm);
  }
  if (args.infra.gh) {
    config.githubActions = buildGhActionsAnswers(
      args.stack,
      args.dockerForm.projectName,
      args.ghForm,
      args.dockerForm,
    );
  }

  const body = {
    config,
    options: {
      stack: STACK_OPTION_VALUES[args.stack],
      infrastructures,
    },
  };

  const route = STACK_ROUTES[args.stack];
  return postJson<GenerateResult>(`${API_BASE_URL}/${route}/generate`, body);
}

export function useGenerateMutation() {
  return useMutation({
    mutationFn: generateInfrastructure,
  });
}

export function toAbsoluteDownloadUrl(downloadUrl: string): string {
  if (downloadUrl.startsWith("http")) return downloadUrl;
  return `${API_BASE_URL}${downloadUrl}`;
}
