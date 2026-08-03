export type StackId = "node" | "fastapi" | "flask" | "java" | "go" | "rust";
export type ComputeId = "ec2" | "ecs" | "eks";
export type PathId = "app" | "cloud";
export type DbChoice = "none" | "postgresql" | "mysql" | "mongodb";
export type Environment = "production" | "staging" | "development";

export type ScreenName =
  | "landing"
  | "path"
  | "stack"
  | "infra"
  | "dockerform"
  | "ghform"
  | "tfcompute"
  | "tfform"
  | "review"
  | "generating"
  | "result"
  | "error";

export interface DockerFormState {
  projectName: string;
  port: string;
  database: DbChoice;
  redis: boolean;
  appType: "api" | "spa";
  poetry: boolean;
  runner: "uvicorn" | "gunicorn" | "pip";
  appPath: string;
  runners: string[];
  buildTool: "maven" | "gradle";
  distroless: boolean;
}

export type CiProvider = "github-actions" | "circleci";

export interface GhFormState {
  ciProvider: CiProvider;
  buildPush: boolean;
  sshDeploy: boolean;
  deployPath: string;
  serviceUser: string;
}

export interface TfFormState {
  projectName: string;
  region: string;
  environment: Environment;
  port: string;
  database: DbChoice;
  redis: boolean;
  minCapacity: string;
  maxCapacity: string;
  desiredCapacity: string;
  instanceType: string;
  cpuUnits: string;
  memory: string;
  containerImageUri: string;
  k8sVersion: string;
}

export interface GenerateResult {
  zipPath: string;
  downloadUrl: string;
}

export interface FileTreeEntry {
  label: string;
  depth: number;
}

export interface ReviewRow {
  label: string;
  value: string;
}

export interface ReviewSection {
  title: string;
  editTarget: ScreenName;
  rows: ReviewRow[];
}
