import type { BioEntity } from "@/src/types/entity";
import { bioEntityTypeLabels } from "@/src/types/entity";
import { Badge } from "@/components/ui/badge";

type EntityBadgeProps = {
  entity: BioEntity;
};

export function EntityBadge({ entity }: EntityBadgeProps) {
  return (
    <div className="rounded-2xl border bg-muted/40 p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h3 className="font-semibold">{entity.name}</h3>
        <Badge variant="secondary">{bioEntityTypeLabels[entity.type]}</Badge>
      </div>
      <p className="text-sm leading-7 text-muted-foreground">{entity.description}</p>
      <p className="mt-3 text-xs leading-6 text-muted-foreground">
        证据：p. {entity.pageNumber} · {entity.evidenceText}
      </p>
      <p className="mt-2 text-xs font-semibold text-primary">
        置信度 {(entity.confidence * 100).toFixed(0)}%
      </p>
    </div>
  );
}
