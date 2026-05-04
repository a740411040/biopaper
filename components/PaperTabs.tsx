"use client";

import { useState } from "react";
import {
  BookOpen,
  ChartNoAxesColumn,
  Dna,
  FileText,
  Lightbulb,
  Loader2,
  MessageSquareQuote,
  RefreshCw,
  Sparkles
} from "lucide-react";
import type {
  PaperAnalysisBundle,
  SummarizePaperErrorResponse,
  SummarizePaperResponse
} from "@/src/types/api";
import type { PaperSummary } from "@/src/types/paper";
import { ChatPanel } from "@/src/components/paper/ChatPanel";
import { CitationCoveragePanel } from "@/src/components/paper/CitationCoveragePanel";
import { EntityPanel } from "@/src/components/paper/EntityPanel";
import { FigureInsightPanel } from "@/src/components/paper/FigureInsightPanel";
import { ResearchRelevancePanel } from "@/src/components/paper/ResearchRelevancePanel";
import { CitationBlock } from "@/components/CitationBlock";
import { EmptyState } from "@/components/EmptyState";
import { SummaryCard } from "@/components/SummaryCard";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type PaperTabsProps = {
  analysis: PaperAnalysisBundle;
};

const tabs = [
  { id: "overview", label: "总览", icon: BookOpen },
  { id: "summary", label: "结构化摘要", icon: FileText },
  { id: "entities", label: "关键实体", icon: Dna },
  { id: "figures", label: "图表解释", icon: ChartNoAxesColumn },
  { id: "chat", label: "原文问答", icon: MessageSquareQuote },
  { id: "ideas", label: "研究启发", icon: Lightbulb }
] as const;

type TabId = (typeof tabs)[number]["id"];

function getSummaryCards(summary: PaperSummary) {
  return [
    { title: "研究背景", content: summary.background },
    { title: "研究目的", content: summary.objective },
    { title: "实验材料", content: summary.materials },
    { title: "实验方法", content: summary.methods },
    { title: "主要结果", content: summary.results },
    { title: "结论", content: summary.conclusion },
    { title: "创新点", content: summary.innovation },
    { title: "局限性", content: summary.limitations }
  ];
}

function getSummaryClaims(summary: PaperSummary) {
  return [
    summary.background,
    summary.objective,
    summary.materials,
    summary.methods,
    summary.results,
    summary.conclusion,
    summary.innovation,
    summary.limitations
  ];
}

export function PaperTabs({ analysis }: PaperTabsProps) {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [summary, setSummary] = useState<PaperSummary | null>(analysis.summary);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const { paper, sections, entities, figureInsights, chatMessages, researchRelevance } = analysis;
  const answerCitations = chatMessages.flatMap((message) => message.citations);
  const sourceTexts = [...sections.map((section) => section.content), ...(analysis.chunks ?? []).map((chunk) => chunk.content)];

  const generateSummary = async () => {
    setIsGeneratingSummary(true);
    setSummaryError(null);

    try {
      const response = await fetch(`/api/papers/${paper.id}/summarize`, {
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
      const result = (await response.json()) as SummarizePaperResponse | SummarizePaperErrorResponse;

      if (!response.ok || !result.ok) {
        throw new Error(!result.ok ? result.error : "摘要生成失败，请稍后重试。");
      }

      setSummary(result.summary);
    } catch (error) {
      setSummaryError(error instanceof Error ? error.message : "摘要生成失败，请稍后重试。");
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <aside className="h-fit rounded-3xl border bg-white/85 p-3 shadow-sm lg:sticky lg:top-24">
        <p className="px-3 pb-3 pt-2 text-xs font-semibold uppercase tracking-[0.25em] text-muted-foreground">
          文献结构导航
        </p>
        <div className="grid gap-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold transition-colors",
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </aside>

      <section className="min-h-[620px]">
        {activeTab === "overview" ? (
          <div className="grid gap-5">
            {summary ? (
              <SummaryCard title="一句话总览" content={summary.conclusion} highlight />
            ) : (
              <EmptyState
                icon={Sparkles}
                title="还没有结构化摘要"
                description="PDF 文本已经解析完成。点击生成后，BioPaper AI 会调用大语言模型生成中文结构化摘要。"
              >
                <Button className="mt-6" onClick={generateSummary} disabled={isGeneratingSummary}>
                  {isGeneratingSummary ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                  生成结构化摘要
                </Button>
              </EmptyState>
            )}

            <Card className="bg-white/85 p-6">
              <h2 className="mb-4 text-xl font-semibold">核心章节结构</h2>
              <div className="grid gap-3 md:grid-cols-2">
                {sections.map((section) => (
                  <div key={section.id} className="rounded-2xl border bg-muted/40 p-4">
                    <p className="text-sm font-semibold">{section.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      p. {section.pageStart}-{section.pageEnd} · order {section.order}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            {answerCitations.length > 0 ? (
              <Card className="bg-white/85 p-6">
                <h2 className="mb-4 text-xl font-semibold">核心引用证据</h2>
                <div className="space-y-4">
                  {answerCitations.map((citation) => (
                    <CitationBlock key={citation.id} citation={citation} />
                  ))}
                </div>
              </Card>
            ) : null}
          </div>
        ) : null}

        {activeTab === "summary" ? (
          <div className="grid gap-5">
            <Card className="bg-white/85 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold">中文结构化摘要</h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    摘要会尽量保留原文依据，gene、protein、metabolite 名称保持英文原名。
                  </p>
                </div>
                <Button onClick={generateSummary} disabled={isGeneratingSummary}>
                  {isGeneratingSummary ? <Loader2 className="h-4 w-4 animate-spin" /> : summary ? <RefreshCw className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
                  {summary ? "重新生成" : "生成结构化摘要"}
                </Button>
              </div>
              {summaryError ? (
                <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700">
                  {summaryError}
                </div>
              ) : null}
            </Card>

            {summary ? (
              <>
                <CitationCoveragePanel
                  title="摘要 Citation Coverage 检查"
                  claims={getSummaryClaims(summary)}
                  citations={summary.citationHints}
                  sourceTexts={sourceTexts}
                />
                {getSummaryCards(summary).map((section) => (
                  <SummaryCard key={section.title} {...section} />
                ))}
                <Card className="bg-white/85 p-6">
                  <h2 className="mb-3 text-xl font-semibold">关键词</h2>
                  <div className="flex flex-wrap gap-2">
                    {summary.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </Card>
                <Card className="bg-white/85 p-6">
                  <h2 className="mb-4 text-xl font-semibold">引用依据 citationHints</h2>
                  <div className="space-y-4">
                    {summary.citationHints.map((hint) => (
                      <div key={`${hint.claim}-${hint.pageNumber}`} className="rounded-2xl border-l-4 border-primary bg-muted/50 p-4">
                        <p className="text-sm font-semibold">{hint.claim}</p>
                        <p className="mt-2 text-xs text-muted-foreground">
                          {hint.sectionTitle} · p. {hint.pageNumber}
                        </p>
                        <p className="mt-3 text-sm leading-7 text-muted-foreground">{hint.evidenceText}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              </>
            ) : (
              <EmptyState
                icon={Sparkles}
                title="等待生成摘要"
                description="点击上方按钮后，系统会基于 Abstract、Introduction、Methods、Results、Discussion 等章节生成中文结构化摘要。"
              />
            )}
          </div>
        ) : null}

        {activeTab === "entities" ? (
          <EntityPanel paper={paper} sections={sections} initialEntities={entities} />
        ) : null}

        {activeTab === "figures" ? (
          <FigureInsightPanel
            paper={paper}
            sections={sections}
            initialCaptions={analysis.captions}
            initialFigureInsights={figureInsights}
          />
        ) : null}

        {activeTab === "chat" ? <ChatPanel paper={paper} hasIndex={(analysis.chunks?.length ?? 0) > 0} /> : null}

        {activeTab === "ideas" ? (
          <ResearchRelevancePanel
            paper={paper}
            sections={sections}
            summary={summary}
            entities={entities}
            initialResult={researchRelevance}
          />
        ) : null}
      </section>
    </div>
  );
}
