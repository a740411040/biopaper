import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { generateJson } from "@/src/lib/ai/generateJson";
import { buildSummarizePaperMessages } from "@/src/lib/ai/prompts/summarizePaper";
import { getPaperRecord, savePaperSummary } from "@/src/lib/storage/paperStore";
import type {
  CitationHint,
  Paper,
  PaperSection,
  PaperSummary,
  ParsedPdfResult
} from "@/src/types/paper";
import type { SummarizePaperRequest } from "@/src/types/api";

export const runtime = "nodejs";
export const maxDuration = 60;

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

type SummaryJson = Omit<PaperSummary, "id" | "paperId" | "generatedAt" | "createdAt" | "updatedAt">;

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

function isSummaryJson(value: unknown): value is SummaryJson {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  const requiredStringFields = [
    "background",
    "objective",
    "materials",
    "methods",
    "results",
    "conclusion",
    "innovation",
    "limitations"
  ];

  return (
    requiredStringFields.every((field) => typeof candidate[field] === "string") &&
    isStringArray(candidate.keywords) &&
    isCitationHints(candidate.citationHints)
  );
}

function createFallbackPaper(id: string, body: SummarizePaperRequest): Paper {
  const now = new Date().toISOString();

  return {
    id,
    title: body.paperTitle ?? "Untitled Paper",
    authors: [],
    journal: "待识别",
    year: new Date().getFullYear(),
    doi: null,
    abstract: body.abstract ?? "",
    uploadedAt: now,
    status: "parsed",
    fileName: "manual-input.pdf",
    fileUrl: "",
    pageCount: 0,
    createdAt: now,
    updatedAt: now
  };
}

function createFallbackParseResult(body: SummarizePaperRequest): ParsedPdfResult {
  return {
    fullText: body.fullText ?? body.selectedText ?? body.abstract ?? "",
    pageTexts: [],
    estimatedPageCount: 1,
    detectedTitle: body.paperTitle ?? "Untitled Paper",
    detectedAuthors: [],
    detectedAbstract: body.abstract ?? "",
    detectedDoi: null,
    detectedYear: null,
    possibleSections: []
  };
}

export async function POST(request: Request, context: RouteContext) {
  const { id } = await context.params;

  try {
    const body = (await request.json().catch(() => ({}))) as SummarizePaperRequest;
    const storedRecord = await getPaperRecord(id);
    const paper = storedRecord?.paper ?? createFallbackPaper(id, body);
    const sections: PaperSection[] = storedRecord?.sections ?? body.sections ?? [];
    const parseResult = storedRecord?.parseResult ?? createFallbackParseResult(body);
    const messages = buildSummarizePaperMessages({
      paper,
      abstract: body.abstract ?? paper.abstract,
      sections,
      fullText: body.fullText ?? parseResult.fullText,
      selectedText: body.selectedText
    });
    const summaryJson = await generateJson<SummaryJson>({
      messages,
      temperature: 0.15,
      maxTokens: 2400,
      validate: isSummaryJson
    });
    const now = new Date().toISOString();
    const summary: PaperSummary = {
      id: randomUUID(),
      paperId: id,
      ...summaryJson,
      generatedAt: now,
      createdAt: now,
      updatedAt: now
    };

    if (storedRecord) {
      await savePaperSummary(id, summary);
    }

    return NextResponse.json({
      ok: true,
      summary
    });
  } catch (error) {
    console.error("[BioPaper summarize error]", error);

    return errorResponse(
      error instanceof Error ? error.message : "结构化摘要生成失败，请稍后重试。",
      500
    );
  }
}
