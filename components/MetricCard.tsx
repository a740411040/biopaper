import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

type MetricCardProps = {
  label: string;
  value: string;
  description: string;
  icon: LucideIcon;
};

export function MetricCard({ label, value, description, icon: Icon }: MetricCardProps) {
  return (
    <Card className="bg-white/85 p-5">
      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-3xl font-semibold tracking-tight">{value}</p>
      <p className="mt-2 text-sm font-semibold">{label}</p>
      <p className="mt-2 text-xs leading-6 text-muted-foreground">{description}</p>
    </Card>
  );
}
