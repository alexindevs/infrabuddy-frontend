import { create } from "zustand";
import type {
  ScreenName,
  PathId,
  StackId,
  ComputeId,
  DockerFormState,
  GhFormState,
  TfFormState,
  GenerateResult,
} from "./types";
import { DEFAULT_PORTS, DEFAULT_APP_PATHS } from "./constants";

function getOrder(path: PathId | null, infra: { docker: boolean; gh: boolean }): ScreenName[] {
  if (path === "cloud") return ["path", "tfcompute", "tfform", "review"];
  const order: ScreenName[] = ["path", "stack", "infra"];
  if (infra.docker) order.push("dockerform");
  if (infra.gh) order.push("ghform");
  order.push("review");
  return order;
}

interface WizardState {
  screen: ScreenName;
  path: PathId | null;
  stack: StackId | null;
  infra: { docker: boolean; gh: boolean };
  dockerForm: DockerFormState;
  ghForm: GhFormState;
  tfCompute: ComputeId | null;
  tfForm: TfFormState;
  genMessages: string[];
  result: GenerateResult | null;
  errorMessage: string | null;

  getOrder: () => ScreenName[];
  next: () => void;
  back: () => void;
  goTo: (screen: ScreenName) => void;
  startOver: () => void;

  selectPath: (p: PathId) => void;
  selectStack: (id: StackId) => void;
  selectCompute: (id: ComputeId) => void;
  toggleInfra: (key: "docker" | "gh") => void;

  updateDocker: <K extends keyof DockerFormState>(field: K, value: DockerFormState[K]) => void;
  updateGh: <K extends keyof GhFormState>(field: K, value: GhFormState[K]) => void;
  updateTf: <K extends keyof TfFormState>(field: K, value: TfFormState[K]) => void;
  toggleFlaskRunner: (runner: string) => void;

  setScreen: (screen: ScreenName) => void;
  setGenMessages: (messages: string[]) => void;
  setResult: (result: GenerateResult) => void;
  setError: (message: string) => void;
}

const initialDockerForm: DockerFormState = {
  projectName: "my-api",
  port: "8080",
  database: "postgresql",
  redis: false,
  appType: "api",
  poetry: true,
  runner: "uvicorn",
  appPath: "app/main.py",
  runners: ["gunicorn"],
  buildTool: "maven",
  distroless: false,
};

const initialGhForm: GhFormState = {
  ciProvider: "github-actions",
  buildPush: true,
  sshDeploy: false,
  deployPath: "/opt/my-api",
  serviceUser: "root",
};

const initialTfForm: TfFormState = {
  projectName: "my-service",
  region: "us-east-1",
  environment: "production",
  port: "8080",
  database: "postgresql",
  redis: false,
  minCapacity: "1",
  maxCapacity: "3",
  desiredCapacity: "2",
  instanceType: "t3.medium",
  cpuUnits: "512",
  memory: "1024",
  containerImageUri: "",
  k8sVersion: "1.30",
};

export const useWizardStore = create<WizardState>((set, get) => ({
  screen: "landing",
  path: null,
  stack: null,
  infra: { docker: true, gh: true },
  dockerForm: initialDockerForm,
  ghForm: initialGhForm,
  tfCompute: null,
  tfForm: initialTfForm,
  genMessages: [],
  result: null,
  errorMessage: null,

  getOrder: () => getOrder(get().path, get().infra),

  next: () => {
    const order = get().getOrder();
    const idx = order.indexOf(get().screen);
    if (idx < order.length - 1) {
      set({ screen: order[idx + 1] });
    }
  },

  back: () => {
    const order = get().getOrder();
    const idx = order.indexOf(get().screen);
    if (idx > 0) {
      set({ screen: order[idx - 1] });
    } else {
      set({ screen: "landing", path: null });
    }
  },

  goTo: (screen) => set({ screen }),

  startOver: () =>
    set({
      screen: "landing",
      path: null,
      stack: null,
      tfCompute: null,
      result: null,
      errorMessage: null,
    }),

  selectPath: (p) =>
    set({ path: p, screen: p === "cloud" ? "tfcompute" : "stack" }),

  selectStack: (id) =>
    set((s) => ({
      stack: id,
      screen: "infra",
      dockerForm: {
        ...s.dockerForm,
        port: String(DEFAULT_PORTS[id] ?? 8080),
        appPath: DEFAULT_APP_PATHS[id] ?? s.dockerForm.appPath,
      },
    })),

  selectCompute: (id) => set({ tfCompute: id, screen: "tfform" }),

  toggleInfra: (key) =>
    set((s) => {
      const infra = { ...s.infra, [key]: !s.infra[key] };
      if (!infra.docker && !infra.gh) return {};
      return { infra };
    }),

  updateDocker: (field, value) =>
    set((s) => ({ dockerForm: { ...s.dockerForm, [field]: value } })),

  updateGh: (field, value) =>
    set((s) => ({ ghForm: { ...s.ghForm, [field]: value } })),

  updateTf: (field, value) =>
    set((s) => ({ tfForm: { ...s.tfForm, [field]: value } })),

  toggleFlaskRunner: (r) =>
    set((s) => {
      const cur = s.dockerForm.runners || [];
      const next = cur.includes(r) ? cur.filter((x) => x !== r) : [...cur, r];
      return { dockerForm: { ...s.dockerForm, runners: next.length ? next : cur } };
    }),

  setScreen: (screen) => set({ screen }),
  setGenMessages: (genMessages) => set({ genMessages }),
  setResult: (result) => set({ result, screen: "result" }),
  setError: (errorMessage) => set({ errorMessage, screen: "error" }),
}));
