"use client";

import { useMemo, useState } from "react";
import { Copy, Dna, Loader2, Search, Sparkles } from "lucide-react";
import type {
  ExtractEntitiesErrorResponse,
  ExtractEntitiesResponse
} from "@/src/types/api";
import type { BioEntity, BioEntityType } from "@/src/types/entity";
import { bioEntityTypeLabels, bioEntityTypes } from "@/src/types/entity";
import type { Paper, PaperSection } from "@/src/types/paper";
import { EntityCard } from "@/src/components/paper/EntityCard";
import { EntityFilter } from "@/src/components/paper/EntityFilter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type EntityPanelProps = {
  paper: Paper;
  sections: PaperSection[];
  initialEntities: BioEntity[];
};

function createEmptyCounts(): Record<BioEntityType, number> {
  return bioEntityTypes.reduce(
    (acc, type) => ({
      ...acc,
      [type]: 0
    }),
    {} as Record<BioEntityType, number>
  );
}

function formatEntityList(entities: BioEntity[]) {
  return entities
    .map((entity) => {
      return [
        `${entity.name} (${bioEntityTypeLabels[entity.type]})`,
        `normalizedName: ${entity.normalizedName}`,
        `description: ${entity.description}`,
        `evidence: ${entity.sectionTitle} p.${entity.pageNumber} - ${entity.evidenceText}`,
        `confidence: ${entity.confidence}`
      ].join("\n");
    })
    .join("\n\n");
}

export function EntityPanel({ paper, sections, initialEntities }: EntityPanelProps) {
  const [entities, setEntities] = useState<BioEntity[]>(initialEntities);
  const [activeType, setActiveType] = useState<BioEntityType | "all">("all");
  const [query, setQuery] = useState("");
  const [isExtracting, setIsExtracting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");

  const counts = useMemo(() => {
    return entities.reduce((acc, entity) => {
      acc[entity.type] += 1;
      return acc;
    }, createEmptyCounts());
  }, [entities]);

  const filteredEntities = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return entities.filter((entity) => {
      const matchesType = activeType === "all" || entity.type === activeType;
      const matchesQuery =
        !normalizedQuery ||
        entity.name.toLowerCase().includes(normalizedQuery) ||
        entity.normalizedName.toLowerCase().includes(normalizedQuery);

      return matchesType && matchesQuery;
    });
  }, [activeType, entities, query]);

  const extractEntities = async () => {
    setIsExtracting(true);
    setError(null);

    try {
      const response = await fetch(`/api/papers/${paper.id}/extract-entities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          paperId: paper.id,
          paperTitle: paper.title,
          abstract: paper.abstract,
          sections
        })
      });
      const result = (await response.json()) as ExtractEntitiesResponse | ExtractEntitiesErrorResponse;

      if (!response.ok || !result.ok) {
        throw new Error(!result.ok ? result.error : "实体提取失败，请稍后重试。");
      }

      setEntities(result.entities);
    } catch (extractError) {
      setError(extractError instanceof Error ? extractError.message : "实体提取失败，请稍后重试。");
    } finally {
      setIsExtracting(false);
    }
  };

  const copyEntities = async () => {
    try {
      await navigator.clipboard.writeText(formatEntityList(filteredEntities));
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 1500);
    } catch {
      setCopyState("failed");
      window.setTimeout(() => setCopyState("idle"), 1500);
    }
  };

  return (
    <div className="grid gap-5">
      <Card className="bg-white/85 p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                <Dna className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-2xl font-semibold">关键生物实体</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  自动提取 gene、protein、metabolite、species、pathway、method 和 phenotype 等实体。
                </p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {(["gene", "protein", "metabolite", "species", "method"] as BioEntityType[]).map((type) => (
                <div key={type} className="rounded-2xl border bg-muted/40 p-3">
                  <p className="text-xs text-muted-foreground">{bioEntityTypeLabels[type]}</p>
                  <p className="mt-1 text-2xl font-semibold">{counts[type]}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button onClick={extractEntities} disabled={isExtracting}>
              {isExtracting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {entities.length > 0 ? "重新提取" : "提取关键实体"}
            </Button>
            <Button variant="outline" onClick={copyEntities} disabled={filteredEntities.length === 0}>
              <Copy className="h-4 w-4" />
              {copyState === "copied" ? "已复制" : copyState === "failed" ? "复制失败" : "复制列表"}
            </Button>
          </div>
        </div>

        {error ? (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700">
            {error}
          </div>
        ) : null}
      </Card>

      <Card className="bg-white/85 p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <label className="flex items-center gap-3 rounded-2xl border bg-white px-4 py-3">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索实体名称，例如 CXCL9、RNA-seq、Arabidopsis thaliana"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </label>
          <EntityFilter activeType={activeType} counts={counts} onChange={setActiveType} />
        </div>
      </Card>

      {filteredEntities.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredEntities.map((entity) => (
            <EntityCard key={entity.id} entity={entity} />
          ))}
        </div>
      ) : (
        <Card className="bg-white/85 p-8 text-center">
          <p className="text-lg font-semibold">暂无匹配实体</p>
          <p className="mt-2 text-sm text-muted-foreground">
            可以调整筛选条件，或点击“提取关键实体”生成实体列表。
          </p>
        </Card>
      )}
    </div>
  );
}
