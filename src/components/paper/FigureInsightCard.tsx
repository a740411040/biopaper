import { BarChart3 } from "lucide-react";
import type { FigureInsight } from "@/src/types/paper";
import { calculateConfidenceLabel } from "@/src/lib/quality/calculateConfidenceLabel";
import { EvidenceWarning } from "@/src/components/paper/EvidenceWarning";
import { QualityBadge } from "@/src/components/paper/QualityBadge";
import { Badge } from "@/components/ui/badge";

type FigureInsightCardProps = {
  insight: FigureInsight;
};

export function FigureInsightCard({ insight }: FigureInsightCardProps) {
  const quality = calculateConfidenceLabel(insight.confidence);
  const hasEvidenceGap =
    insight.confidence < 0.7 ||
    /无法判断|证据不足|not enough|insufficient/i.test(`${insight.interpretation} ${insight.relatedResults}`);

  return (
    <div className="rounded-3xl border bg-white/85 p-6 shadow-sm">
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div className="flex gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
            <BarChart3 className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-xl font-semibold">{insight.figureLabel}</h3>
            <p className="mt-1 text-xs text-muted-foreground">p. {insight.pageNumber}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge variant="accent">置信度 {(insight.confidence * 100).toFixed(0)}%</Badge>
          <QualityBadge score={insight.confidence} />
        </div>
      </div>

      {hasEvidenceGap ? (
        <EvidenceWarning
          className="mb-5"
          level={quality.level === "high" ? "medium" : quality.level}
          title="图表解释证据可能不足"
          description="MVP 当前只基于 caption、nearbyText 和 Results 文本解释图表，暂不直接识别图片内容。请在正式引用前回到原图确认。"
        />
      ) : null}

      <div className="space-y-4">
        <section className="rounded-2xl border bg-muted/40 p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            原始 Caption
          </p>
          <p className="text-sm leading-7 text-muted-foreground">{insight.caption}</p>
        </section>

        <section>
          <p className="mb-2 text-sm font-semibold">中文解释</p>
          <p className="text-sm leading-8 text-muted-foreground">{insight.interpretation}</p>
        </section>

        <section>
          <p className="mb-2 text-sm font-semibold">相关结果与支持的结论</p>
          <p className="text-sm leading-8 text-muted-foreground">{insight.relatedResults}</p>
        </section>
      </div>
    </div>
  );
}
