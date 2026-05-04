import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { generateJson } from "@/src/lib/ai/generateJson";
import { buildExplainFiguresMessages } from "@/src/lib/ai/prompts/explainFigures";
import { extractCaptions } from "@/src/lib/pdf/extractCaptions";
import { getPaperRecord, saveFigureInsights, savePaperCaptions } from "@/src/lib/storage/paperStore";
import type { FigureInsightsRequest } from "@/src/types/api";
import type { FigureCaption, FigureInsight } from "@/src/types/paper";

export const runtime = "nodejs";
export const maxDuration = 60;

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

type FigureInsightJson = Omit<FigureInsight, "id" | "paperId" | "createdAt" | "updatedAt">;

function errorResponse(message: string, status = 400) {
  return NextResponse.json(
    {
      ok: false,
      error: message
    },
    { status }
  );
}

function isFigureInsightArray(value: unknown): value is FigureInsightJson[] {
  return (
    Array.isArray(value) &&
    value.every((item) => {
      if (!item || typeof item !== "object") return false;
      const candidate = item as Record<string, unknown>;

      return (
        typeof candidate.figureLabel === "string" &&
        typeof candidate.caption === "string" &&
        typeof candidate.interpretation === "string" &&
        typeof candidate.relatedResults === "string" &&
        typeof candidate.pageNumber === "number" &&
        typeof candidate.confidence === "number"
      );
    })
  );
}

export async function POST(request: Request, context: RouteContext) {
  const { id } = await context.params;

  try {
    const body = (await request.json().catch(() => ({}))) as FigureInsightsRequest;
    const record = await getPaperRecord(id);

    if (!record) {
      return errorResponse("未找到论文记录，请先上传并解析 PDF。", 404);
    }

    const captions: FigureCaption[] =
      body.captions ??
      record.captions ??
      extractCaptions(record.parseResult.fullText, record.parseResult.pageTexts);

    if (captions.length === 0) {
      await savePaperCaptions(id, captions);
      return errorResponse("未从论文文本中识别到 Figure/Table caption。", 404);
    }

    await savePaperCaptions(id, captions);

    const generated = await generateJson<FigureInsightJson[]>({
      messages: buildExplainFiguresMessages({
        paper: record.paper,
        abstract: body.abstract ?? record.paper.abstract,
        sections: body.sections ?? record.sections,
        captions
      }),
      temperature: 0.15,
      maxTokens: 2600,
      jsonMode: false,
      validate: isFigureInsightArray
    });
    const now = new Date().toISOString();
    const figureInsights: FigureInsight[] = generated.map((insight) => ({
      id: randomUUID(),
      paperId: id,
      ...insight,
      confidence: Math.max(0, Math.min(1, insight.confidence)),
      createdAt: now,
      updatedAt: now
    }));

    await saveFigureInsights(id, figureInsights);

    return NextResponse.json({
      ok: true,
      captions,
      figureInsights
    });
  } catch (error) {
    console.error("[BioPaper figure insights error]", error);

    return errorResponse(error instanceof Error ? error.message : "图表解释生成失败，请稍后重试。", 500);
  }
}
