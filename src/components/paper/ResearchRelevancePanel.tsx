"use client";

import { useState } from "react";
import { AlertCircle, Lightbulb } from "lucide-react";
import type {
  ResearchRelevanceErrorResponse,
  ResearchRelevanceResponse
} from "@/src/types/api";
import type { BioEntity } from "@/src/types/entity";
import type { Paper, PaperSection, PaperSummary, ResearchRelevance } from "@/src/types/paper";
import { ResearchRelevanceResult } from "@/src/components/paper/ResearchRelevanceResult";
import { ResearchTopicInput } from "@/src/components/paper/ResearchTopicInput";
import { Card } from "@/components/ui/card";

type ResearchRelevancePanelProps = {
  paper: Paper;
  sections: PaperSection[];
  summary: PaperSummary | null;
  entities: BioEntity[];
  initialResult: ResearchRelevance | null;
};

export function ResearchRelevancePanel({
  paper,
  sections,
  summary,
  entities,
  initialResult
}: ResearchRelevancePanelProps) {
  const [result, setResult] = useState<ResearchRelevance | null>(initialResult);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const analyze = async (userResearchTopic: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/papers/${paper.id}/research-relevance`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          userResearchTopic,
          paperSummary: summary,
          bioEntities: entities,
          sections
        })
      });
      const payload = (await response.json()) as ResearchRelevanceResponse | ResearchRelevanceErrorResponse;

      if (!response.ok || !payload.ok) {
        throw new Error(!payload.ok ? payload.error : "研究关联分析失败，请稍后重试。");
      }

      setResult(payload.researchRelevance);
    } catch (analyzeError) {
      setError(analyzeError instanceof Error ? analyzeError.message : "研究关联分析失败，请稍后重试。");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-5">
      <Card className="bg-white/85 p-6">
        <div className="flex gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
            <Lightbulb className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-2xl font-semibold">这篇论文与我的研究有什么关系？</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              输入你的研究方向，BioPaper AI 会基于论文摘要、实体和章节内容分析可借鉴的方法、相关分子、潜在假设和后续实验建议。
            </p>
          </div>
        </div>
      </Card>

      <ResearchTopicInput isLoading={isLoading} onSubmit={analyze} />

      {error ? (
        <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700">
          <AlertCircle className="mt-1 h-4 w-4 shrink-0" />
          <p>{error}</p>
        </div>
      ) : null}

      {result ? (
        <ResearchRelevanceResult result={result} sourceTexts={sections.map((section) => section.content)} />
      ) : (
        <Card className="bg-white/85 p-8 text-center">
          <p className="text-lg font-semibold">等待分析你的研究方向</p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            建议输入具体研究对象、过程、机制或技术路线，这样模型给出的实验建议会更可操作。
          </p>
        </Card>
      )}
    </div>
  );
}
