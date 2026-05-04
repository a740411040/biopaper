import type { CitationHint } from "@/src/types/paper";
import { checkCitationCoverage } from "@/src/lib/quality/checkCitationCoverage";
import { checkEvidenceConsistency } from "@/src/lib/quality/checkEvidenceConsistency";
import { mergeQualityLevel } from "@/src/lib/quality/calculateConfidenceLabel";
import { EvidenceWarning } from "@/src/components/paper/EvidenceWarning";
import { QualityBadge } from "@/src/components/paper/QualityBadge";
import { Card } from "@/components/ui/card";

type CitationCoveragePanelProps = {
  title?: string;
  claims: string[];
  citations: CitationHint[];
  sourceTexts: string[];
};

export function CitationCoveragePanel({
  title = "AI 输出质量检查",
  claims,
  citations,
  sourceTexts
}: CitationCoveragePanelProps) {
  const coverage = checkCitationCoverage({
    claims,
    citationCount: citations.length
  });
  const consistency = checkEvidenceConsistency(citations, sourceTexts);
  const consistencyLevel = consistency.suspiciousCount === 0 ? "high" : consistency.suspiciousCount < consistency.total ? "medium" : "low";
  const level = mergeQualityLevel([coverage.level, consistencyLevel]);

  return (
    <Card className="bg-white/85 p-5">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Citation Coverage：{coverage.citedClaims}/{coverage.totalClaims} · Evidence suspicious：{consistency.suspiciousCount}/{consistency.total}
          </p>
        </div>
        <QualityBadge level={level} score={coverage.coverage} />
      </div>

      {level !== "high" ? (
        <EvidenceWarning
          className="mt-4"
          level={level}
          title={level === "medium" ? "部分内容需要谨慎阅读" : "证据不足，建议回到原文确认"}
          description={
            consistency.suspiciousCount > 0
              ? "部分 citation 的 evidenceText 未能在论文原文或 chunk 中匹配，可能是模型改写、截断或幻觉。"
              : "部分关键结论缺少 citation，建议不要把这些内容直接当作论文事实。"
          }
        />
      ) : (
        <EvidenceWarning
          className="mt-4"
          level="high"
          title="引用充分"
          description="关键结论基本带有引用，且 evidenceText 能在论文文本中匹配。"
        />
      )}
    </Card>
  );
}
