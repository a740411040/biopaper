import { PaperHeader } from "@/components/PaperHeader";
import { PaperTabs } from "@/components/PaperTabs";
import { AnalysisProgress } from "@/src/components/paper/AnalysisProgress";
import { PaperQuickActions } from "@/src/components/paper/PaperQuickActions";
import { mockPaperAnalysis } from "@/src/lib/mock-data";
import { getPaperRecord } from "@/src/lib/storage/paperStore";
import type { PaperAnalysisBundle } from "@/src/types/api";

type PaperPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export const dynamic = "force-dynamic";

export default async function PaperPage({ params }: PaperPageProps) {
  const { id } = await params;
  const storedRecord = await getPaperRecord(id);
  const analysis: PaperAnalysisBundle = storedRecord
    ? {
        ...mockPaperAnalysis,
        paper: storedRecord.paper,
        sections: storedRecord.sections,
        chunks: storedRecord.chunks ?? [],
        summary: storedRecord.summary ?? null,
        entities: storedRecord.entities ?? [],
        captions: storedRecord.captions ?? [],
        figureInsights: storedRecord.figureInsights ?? [],
        chatMessages: storedRecord.chatMessages ?? [],
        researchRelevance: storedRecord.researchRelevance ?? null
      }
    : {
        ...mockPaperAnalysis,
        paper: {
          ...mockPaperAnalysis.paper,
          id
        }
      };

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <PaperHeader paper={analysis.paper} />
      <AnalysisProgress analysis={analysis} />
      <div className="mb-6 xl:hidden">
        <PaperQuickActions analysis={analysis} />
      </div>
      <div className="grid gap-6 xl:grid-cols-[1fr_300px]">
        <PaperTabs analysis={analysis} />
        <aside className="hidden xl:block">
          <PaperQuickActions analysis={analysis} />
        </aside>
      </div>
    </main>
  );
}
