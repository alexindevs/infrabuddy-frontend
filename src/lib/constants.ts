import type { StackId, ComputeId, DbChoice } from "./types";

export const STACKS: Array<{
  id: StackId;
  name: string;
  tagline: string;
  shape: "hexagon" | "triangle" | "diamond" | "circle" | "square" | "pentagon";
}> = [
  { id: "node", name: "Node.js", tagline: "Express/Fastify-style APIs", shape: "hexagon" },
  { id: "fastapi", name: "FastAPI", tagline: "Async Python APIs", shape: "triangle" },
  { id: "flask", name: "Flask", tagline: "Classic Python web apps", shape: "diamond" },
  { id: "java", name: "Java", tagline: "Spring Boot & friends", shape: "circle" },
  { id: "go", name: "Go", tagline: "Compiled, fast, small images", shape: "square" },
  { id: "rust", name: "Rust", tagline: "Compiled, memory-safe", shape: "pentagon" },
];

export const STACK_NAMES: Record<StackId, string> = {
  node: "Node.js",
  fastapi: "FastAPI",
  flask: "Flask",
  java: "Java",
  go: "Go",
  rust: "Rust",
};

// Route prefixes the InfraBuddy API expects (golang != go)
export const STACK_ROUTES: Record<StackId, string> = {
  node: "node",
  fastapi: "fastapi",
  flask: "flask",
  java: "java",
  go: "golang",
  rust: "rust",
};

// The `options.stack` literal each backend GenerateOptions type expects.
// Only Node differs from its route (route "node", stack literal "nodejs").
export const STACK_OPTION_VALUES: Record<StackId, string> = {
  node: "nodejs",
  fastapi: "fastapi",
  flask: "flask",
  java: "java",
  go: "golang",
  rust: "rust",
};

export const COMPUTE_NAMES: Record<ComputeId, string> = {
  ec2: "EC2",
  ecs: "ECS Fargate",
  eks: "EKS",
};

export const DB_LABELS: Record<DbChoice, string> = {
  none: "None",
  postgresql: "PostgreSQL",
  mysql: "MySQL",
  mongodb: "MongoDB",
};

export const COMPILED_STACKS: StackId[] = ["go", "rust", "java"];

export const DEFAULT_PORTS: Record<StackId, number> = {
  node: 3000,
  fastapi: 8000,
  flask: 5000,
  java: 8080,
  go: 8080,
  rust: 8080,
};

export const DEFAULT_APP_PATHS: Partial<Record<StackId, string>> = {
  fastapi: "app.main:app",
  flask: "app.py",
};

export const AWS_REGIONS = ["us-east-1", "us-west-2", "eu-west-1", "ap-southeast-1"];

export const INSTANCE_TYPES = ["t3.small", "t3.medium", "t3.large", "m5.large"];

export const K8S_VERSIONS = ["1.30", "1.29", "1.28"];

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";
