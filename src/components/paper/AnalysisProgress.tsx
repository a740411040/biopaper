import { Bot, Database, Dna, FileText, Images, MessageSquareQuote } from "lucide-react";
import type { PaperAnalysisBundle } from "@/src/types/api";
import { Card } from "@/components/ui/card";

type AnalysisProgressProps = {
  analysis: PaperAnalysisBundle;
};

export function AnalysisProgress({ analysis }: AnalysisProgressProps) {
  const items = [
    { label: "PDF Parsed", done: analysis.sections.length > 0, icon: FileText },
    { label: "Summary", done: Boolean(analysis.summary), icon: Bot },
    { label: "Entities", done: analysis.entities.length > 0, icon: Dna },
    { label: "Figures", done: analysis.figureInsights.length > 0, icon: Images },
    { label: "RAG Index", done: analysis.chunks.length > 0, icon: Database },
    { label: "Q&A", done: analysis.chatMessages.length > 0, icon: MessageSquareQuote }
  ];
  const completed = items.filter((item) => item.done).length;
  const progress = Math.round((completed / items.length) * 100);

  return (
    <Card className="mb-6 bg-white/85 p-5">
      <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-primary">Analysis Progress</p>
          <p className="text-sm text-muted-foreground">展示这篇论文当前已经完成的 AI 分析模块。</p>
        </div>
        <p className="text-2xl font-semibold">{progress}%</p>
      </div>
      <div className="mb-4 h-2 overflow-hidden rounded-full bg-secondary">
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress}%` }} />
      </div>
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-6">
        {items.map((item) => (
          <div key={item.label} className={`rounded-2xl border p-3 ${item.done ? "bg-emerald-50 text-emerald-800" : "bg-muted/35 text-muted-foreground"}`}>
            <item.icon className="mb-2 h-4 w-4" />
            <p className="text-xs font-semibold">{item.label}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
