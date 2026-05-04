import type { ResearchRelevance } from "@/src/types/paper";
import { CitationCoveragePanel } from "@/src/components/paper/CitationCoveragePanel";
import { EvidenceList } from "@/src/components/paper/EvidenceList";
import { SuggestionList } from "@/src/components/paper/SuggestionList";

type ResearchRelevanceResultProps = {
  result: ResearchRelevance;
  sourceTexts?: string[];
};

export function ResearchRelevanceResult({ result, sourceTexts = [] }: ResearchRelevanceResultProps) {
  const claims = [
    result.relevanceSummary,
    ...result.usefulMethods,
    ...result.usefulGenes,
    ...result.usefulMetabolites,
    ...result.possibleHypotheses,
    ...result.followUpExperiments,
    ...result.cautionPoints
  ];

  return (
    <div className="grid gap-5">
      <section className="rounded-3xl border bg-secondary/50 p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">总体相关性总结</p>
        <h3 className="mt-3 text-xl font-semibold">{result.userResearchTopic}</h3>
        <p className="mt-4 text-sm leading-8 text-muted-foreground">{result.relevanceSummary}</p>
      </section>

      <CitationCoveragePanel
        title="研究启发质量检查"
        claims={claims}
        citations={result.citations}
        sourceTexts={sourceTexts}
      />

      <div className="grid gap-5 md:grid-cols-2">
        <SuggestionList title="可借鉴的实验方法" items={result.usefulMethods} />
        <SuggestionList title="相关基因或蛋白" items={result.usefulGenes} />
        <SuggestionList title="相关代谢物" items={result.usefulMetabolites} />
        <SuggestionList title="可能提出的新假设" items={result.possibleHypotheses} markInference />
        <SuggestionList title="后续实验建议" items={result.followUpExperiments} />
        <SuggestionList title="需要谨慎的地方" items={result.cautionPoints} />
      </div>

      <EvidenceList citations={result.citations} />
    </div>
  );
}
