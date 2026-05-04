import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import type { QualityLevel } from "@/src/lib/quality/calculateConfidenceLabel";
import { calculateConfidenceLabel } from "@/src/lib/quality/calculateConfidenceLabel";
import { cn } from "@/lib/utils";

type QualityBadgeProps = {
  score?: number | null;
  level?: QualityLevel;
  label?: string;
  description?: string;
  className?: string;
};

const levelStyles: Record<QualityLevel, string> = {
  high: "border-emerald-200 bg-emerald-50 text-emerald-800",
  medium: "border-amber-200 bg-amber-50 text-amber-800",
  low: "border-red-200 bg-red-50 text-red-800"
};

const icons = {
  high: CheckCircle2,
  medium: AlertTriangle,
  low: ShieldAlert
};

export function QualityBadge({ score, level, label, description, className }: QualityBadgeProps) {
  const computed = calculateConfidenceLabel(score);
  const resolvedLevel = level ?? computed.level;
  const Icon = icons[resolvedLevel];

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold",
        levelStyles[resolvedLevel],
        className
      )}
      title={description ?? computed.description}
    >
      <Icon className="h-3.5 w-3.5" />
      <span>{label ?? computed.label}</span>
      {typeof score === "number" ? <span>{Math.round(Math.max(0, Math.min(1, score)) * 100)}%</span> : null}
    </div>
  );
}
