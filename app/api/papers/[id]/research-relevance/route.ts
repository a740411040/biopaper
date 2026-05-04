import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { generateJson } from "@/src/lib/ai/generateJson";
import { buildAnalyzeResearchRelevanceMessages } from "@/src/lib/ai/prompts/analyzeResearchRelevance";
import { mockPaperAnalysis } from "@/src/lib/mock-data";
import { getPaperRecord, saveResearchRelevance } from "@/src/lib/storage/paperStore";
import type { ResearchRelevanceRequest } from "@/src/types/api";
import type { CitationHint, Paper, PaperSection, PaperSummary, ResearchRelevance } from "@/src/types/paper";
import type { BioEntity } from "@/src/types/entity";

export const runtime = "nodejs";
export const maxDuration = 60;

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

type ResearchRelevanceJson = Omit<
  ResearchRelevance,
  "id" | "paperId" | "userResearchTopic" | "createdAt" | "updatedAt"
>;

type ResearchRelevanceSource = {
  paper: Paper;
  summary: PaperSummary | null;
  entities: BioEntity[];
  sections: PaperSection[];
  shouldPersist: boolean;
};

function errorResponse(message: string, status = 400) {
  return NextResponse.json(
    {
      ok: false,
      error: message
    },
    { status }
  );
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function isCitationHints(value: unknown): value is CitationHint[] {
  return (
    Array.isArray(value) &&
    value.every((item) => {
      if (!item || typeof item !== "object") return false;
      const candidate = item as Record<string, unknown>;
      return (
        typeof candidate.claim === "string" &&
        typeof candidate.evidenceText === "string" &&
        typeof candidate.sectionTitle === "string" &&
        typeof candidate.pageNumber === "number"
      );
    })
  );
}

function isResearchRelevanceJson(value: unknown): value is ResearchRelevanceJson {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.relevanceSummary === "string" &&
    isStringArray(candidate.usefulMethods) &&
    isStringArray(candidate.usefulGenes) &&
    isStringArray(candidate.usefulMetabolites) &&
    isStringArray(candidate.possibleHypotheses) &&
    isStringArray(candidate.followUpExperiments) &&
    isStringArray(candidate.cautionPoints) &&
    isCitationHints(candidate.citations)
  );
}

async function getAnalysisSource(paperId: string): Promise<ResearchRelevanceSource | null> {
  const record = await getPaperRecord(paperId);

  if (record) {
    return {
      paper: record.paper,
      summary: record.summary ?? null,
      entities: record.entities ?? [],
      sections: record.sections,
      shouldPersist: true
    };
  }

  if (paperId === mockPaperAnalysis.paper.id) {
    return {
      paper: mockPaperAnalysis.paper,
      summary: mockPaperAnalysis.summary,
      entities: mockPaperAnalysis.entities,
      sections: mockPaperAnalysis.sections,
      shouldPersist: false
    };
  }

  return null;
}

export async function POST(request: Request, context: RouteContext) {
  const { id } = await context.params;

  try {
    const body = (await request.json()) as ResearchRelevanceRequest;
    const userResearchTopic = body.userResearchTopic?.trim();

    if (!userResearchTopic) {
      return errorResponse("请输入你的研究方向。");
    }

    const source = await getAnalysisSource(id);

    if (!source) {
      return errorResponse("未找到论文记录，请先上传并解析 PDF。", 404);
    }

    const generated = await generateJson<ResearchRelevanceJson>({
      messages: buildAnalyzeResearchRelevanceMessages({
        paper: source.paper,
        userResearchTopic,
        paperSummary: body.paperSummary ?? source.summary,
        bioEntities: body.bioEntities ?? source.entities,
        sections: body.sections ?? source.sections
      }),
      temperature: 0.2,
      maxTokens: 2400,
      validate: isResearchRelevanceJson
    });
    const now = new Date().toISOString();
    const researchRelevance: ResearchRelevance = {
      id: randomUUID(),
      paperId: id,
      userResearchTopic,
      ...generated,
      createdAt: now,
      updatedAt: now
    };

    if (source.shouldPersist) {
      await saveResearchRelevance(id, researchRelevance);
    }

    return NextResponse.json({
      ok: true,
      researchRelevance
    });
  } catch (error) {
    console.error("[BioPaper research relevance error]", error);

    return errorResponse(error instanceof Error ? error.message : "研究关联分析失败，请稍后重试。", 500);
  }
}
