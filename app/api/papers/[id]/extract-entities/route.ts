import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { generateJson } from "@/src/lib/ai/generateJson";
import { buildExtractBioEntitiesMessages } from "@/src/lib/ai/prompts/extractBioEntities";
import { getPaperRecord, savePaperEntities } from "@/src/lib/storage/paperStore";
import { bioEntityTypes, type BioEntity, type BioEntityType } from "@/src/types/entity";
import type { ExtractEntitiesRequest } from "@/src/types/api";
import type { Paper, PaperSection, ParsedPdfResult } from "@/src/types/paper";

export const runtime = "nodejs";
export const maxDuration = 60;

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

type EntityJson = Omit<BioEntity, "id" | "paperId" | "createdAt" | "updatedAt">;

function errorResponse(message: string, status = 400) {
  return NextResponse.json(
    {
      ok: false,
      error: message
    },
    { status }
  );
}

function isBioEntityType(value: unknown): value is BioEntityType {
  return typeof value === "string" && bioEntityTypes.includes(value as BioEntityType);
}

function isEntityJsonArray(value: unknown): value is EntityJson[] {
  return (
    Array.isArray(value) &&
    value.every((item) => {
      if (!item || typeof item !== "object") return false;
      const candidate = item as Record<string, unknown>;

      return (
        typeof candidate.name === "string" &&
        isBioEntityType(candidate.type) &&
        typeof candidate.normalizedName === "string" &&
        typeof candidate.description === "string" &&
        typeof candidate.evidenceText === "string" &&
        typeof candidate.sectionTitle === "string" &&
        typeof candidate.pageNumber === "number" &&
        typeof candidate.confidence === "number" &&
        candidate.confidence >= 0 &&
        candidate.confidence <= 1
      );
    })
  );
}

function createFallbackPaper(id: string, body: ExtractEntitiesRequest): Paper {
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

function createFallbackParseResult(body: ExtractEntitiesRequest): ParsedPdfResult {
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
    const body = (await request.json().catch(() => ({}))) as ExtractEntitiesRequest;
    const storedRecord = await getPaperRecord(id);
    const paper = storedRecord?.paper ?? createFallbackPaper(id, body);
    const sections: PaperSection[] = storedRecord?.sections ?? body.sections ?? [];
    const parseResult = storedRecord?.parseResult ?? createFallbackParseResult(body);
    const messages = buildExtractBioEntitiesMessages({
      paper,
      abstract: body.abstract ?? paper.abstract,
      sections,
      fullText: body.fullText ?? parseResult.fullText,
      selectedText: body.selectedText
    });
    const extracted = await generateJson<EntityJson[]>({
      messages,
      temperature: 0.1,
      maxTokens: 2600,
      jsonMode: false,
      validate: isEntityJsonArray
    });
    const now = new Date().toISOString();
    const entities: BioEntity[] = extracted.map((entity) => ({
      id: randomUUID(),
      paperId: id,
      ...entity,
      confidence: Math.max(0, Math.min(1, entity.confidence)),
      createdAt: now,
      updatedAt: now
    }));

    if (storedRecord) {
      await savePaperEntities(id, entities);
    }

    return NextResponse.json({
      ok: true,
      entities
    });
  } catch (error) {
    console.error("[BioPaper extract entities error]", error);

    return errorResponse(
      error instanceof Error ? error.message : "关键实体提取失败，请稍后重试。",
      500
    );
  }
}
