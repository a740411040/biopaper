import { AlertTriangle, ShieldCheck } from "lucide-react";
import type { QualityLevel } from "@/src/lib/quality/calculateConfidenceLabel";
import { cn } from "@/lib/utils";

type EvidenceWarningProps = {
  level: QualityLevel;
  title: string;
  description: string;
  className?: string;
};

const styles: Record<QualityLevel, string> = {
  high: "border-emerald-200 bg-emerald-50 text-emerald-800",
  medium: "border-amber-200 bg-amber-50 text-amber-800",
  low: "border-red-200 bg-red-50 text-red-800"
};

export function EvidenceWarning({ level, title, description, className }: EvidenceWarningProps) {
  const Icon = level === "high" ? ShieldCheck : AlertTriangle;

  return (
    <div className={cn("flex items-start gap-3 rounded-2xl border p-4 text-sm leading-7", styles[level], className)}>
      <Icon className="mt-1 h-4 w-4 shrink-0" />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="mt-1 opacity-90">{description}</p>
      </div>
    </div>
  );
}
