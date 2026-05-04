import type { BioEntity } from "@/src/types/entity";
import { bioEntityTypeLabels } from "@/src/types/entity";
import { QualityBadge } from "@/src/components/paper/QualityBadge";
import { Badge } from "@/components/ui/badge";

type EntityCardProps = {
  entity: BioEntity;
};

export function EntityCard({ entity }: EntityCardProps) {
  return (
    <div className="rounded-3xl border bg-white/80 p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{entity.name}</h3>
          <p className="mt-1 text-xs text-muted-foreground">
            Normalized: {entity.normalizedName}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{bioEntityTypeLabels[entity.type]}</Badge>
          <QualityBadge score={entity.confidence} />
        </div>
      </div>

      <p className="text-sm leading-7 text-muted-foreground">{entity.description}</p>

      <div className="mt-4 rounded-2xl border-l-4 border-primary bg-muted/50 p-4">
        <p className="text-xs font-semibold text-primary">
          {entity.sectionTitle} · p. {entity.pageNumber}
        </p>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">{entity.evidenceText}</p>
      </div>

      <div className="mt-4">
        <div className="mb-2 flex items-center justify-between text-xs font-medium text-muted-foreground">
          <span>置信度</span>
          <span>{(entity.confidence * 100).toFixed(0)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary"
            style={{ width: `${Math.max(0, Math.min(100, entity.confidence * 100))}%` }}
          />
        </div>
      </div>
    </div>
  );
}
