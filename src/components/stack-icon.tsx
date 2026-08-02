import {
  Hexagon,
  Triangle,
  Diamond,
  Circle,
  Square,
  Pentagon,
  type LucideIcon,
} from "lucide-react";
import type { StackId } from "@/lib/types";

const ICONS: Record<StackId, LucideIcon> = {
  node: Hexagon,
  fastapi: Triangle,
  flask: Diamond,
  java: Circle,
  go: Square,
  rust: Pentagon,
};

export function StackIcon({ stack, className }: { stack: StackId; className?: string }) {
  const Icon = ICONS[stack];
  return <Icon className={className} strokeWidth={1.75} />;
}
