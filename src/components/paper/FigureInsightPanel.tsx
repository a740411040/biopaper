"use client";

import { useState } from "react";
import { AlertCircle, Images, Loader2, Sparkles } from "lucide-react";
import type {
  FigureInsightsErrorResponse,
  FigureInsightsResponse
} from "@/src/types/api";
import type { FigureCaption, FigureInsight, Paper, PaperSection } from "@/src/types/paper";
import { FigureInsightCard } from "@/src/components/paper/FigureInsightCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type FigureInsightPanelProps = {
  paper: Paper;
  sections: PaperSection[];
  initialCaptions?: FigureCaption[];
  initialFigureInsights: FigureInsight[];
};

export function FigureInsightPanel({
  paper,
  sections,
  initialCaptions = [],
  initialFigureInsights
}: FigureInsightPanelProps) {
  const [captions, setCaptions] = useState<FigureCaption[]>(initialCaptions);
  const [figureInsights, setFigureInsights] = useState<FigureInsight[]>(initialFigureInsights);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateFigureInsights = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch(`/api/papers/${paper.id}/figure-insights`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          paperId: paper.id,
          paperTitle: paper.title,
          abstract: paper.abstract,
          captions,
          sections
        })
      });
      const result = (await response.json()) as FigureInsightsResponse | FigureInsightsErrorResponse;

      if (!response.ok || !result.ok) {
        throw new Error(!result.ok ? result.error : "图表解释生成失败，请稍后重试。");
      }

      setCaptions(result.captions);
      setFigureInsights(result.figureInsights);
    } catch (figureError) {
      setError(figureError instanceof Error ? figureError.message : "图表解释生成失败，请稍后重试。");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="grid gap-5">
      <Card className="bg-white/85 p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
              <Images className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-2xl font-semibold">图表解释</h2>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                MVP 当前基于 caption 和 Results 文本解释图表，暂不直接识别图片内容。
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                已识别 caption：{captions.length} 个 · 已生成解释：{figureInsights.length} 个
              </p>
            </div>
          </div>

          <Button onClick={generateFigureInsights} disabled={isGenerating}>
            {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {figureInsights.length > 0 ? "重新生成图表解释" : "生成图表解释"}
          </Button>
        </div>

        {error ? (
          <div className="mt-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700">
            <AlertCircle className="mt-1 h-4 w-4 shrink-0" />
            <p>{error}</p>
          </div>
        ) : null}
      </Card>

      {figureInsights.length > 0 ? (
        <div className="grid gap-5">
          {figureInsights.map((insight) => (
            <FigureInsightCard key={insight.id} insight={insight} />
          ))}
        </div>
      ) : (
        <Card className="bg-white/85 p-8 text-center">
          <Images className="mx-auto mb-3 h-8 w-8 text-primary" />
          <p className="text-lg font-semibold">还没有图表解释</p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            点击“生成图表解释”后，系统会先识别 Figure/Table captions，再结合 Results 文本生成中文说明。
          </p>
        </Card>
      )}
    </div>
  );
}
