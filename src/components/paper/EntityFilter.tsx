import type { BioEntityType } from "@/src/types/entity";
import { bioEntityTypeLabels, bioEntityTypes } from "@/src/types/entity";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type EntityFilterProps = {
  activeType: BioEntityType | "all";
  counts: Record<BioEntityType, number>;
  onChange: (type: BioEntityType | "all") => void;
};

export function EntityFilter({ activeType, counts, onChange }: EntityFilterProps) {
  const total = bioEntityTypes.reduce((sum, type) => sum + counts[type], 0);

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        type="button"
        size="sm"
        variant={activeType === "all" ? "default" : "outline"}
        onClick={() => onChange("all")}
      >
        全部 {total}
      </Button>
      {bioEntityTypes.map((type) => (
        <button
          key={type}
          type="button"
          onClick={() => onChange(type)}
          className={cn(
            "rounded-full border px-3 py-2 text-xs font-semibold transition-colors",
            activeType === type
              ? "border-primary bg-primary text-primary-foreground"
              : "bg-white/70 text-muted-foreground hover:bg-secondary hover:text-foreground"
          )}
        >
          {bioEntityTypeLabels[type]} {counts[type] ?? 0}
        </button>
      ))}
    </div>
  );
}
