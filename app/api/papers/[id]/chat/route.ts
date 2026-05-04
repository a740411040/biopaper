import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { generateJson } from "@/src/lib/ai/generateJson";
import { generateEmbedding } from "@/src/lib/ai/embedding";
import { buildAnswerWithCitationsMessages } from "@/src/lib/ai/prompts/answerWithCitations";
import { checkEvidenceConsistency } from "@/src/lib/quality/checkEvidenceConsistency";
import { retrieveRelevantPaperChunks } from "@/src/lib/rag/retrieve";
import { appendPaperChatMessages, getPaperRecord } from "@/src/lib/storage/paperStore";
import type { RagAnswer, RagCitation } from "@/src/types/chat";
import type { ChatPaperRequest } from "@/src/types/api";
import type { Citation } from "@/src/types/paper";

export const runtime = "nodejs";
export const maxDuration = 60;

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

function errorResponse(message: string, status = 400, needsIndex = false) {
  return NextResponse.json(
    {
      ok: false,
      error: message,
      needsIndex
    },
    { status }
  );
}

function isRagCitation(value: unknown): value is RagCitation {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.id === "string" &&
    typeof candidate.pageNumber === "number" &&
    typeof candidate.sectionTitle === "string" &&
    typeof candidate.evidenceText === "string"
  );
}

function isRagAnswer(value: unknown): value is RagAnswer {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;

  return (
    typeof candidate.answer === "string" &&
    Array.isArray(candidate.citations) &&
    candidate.citations.every(isRagCitation) &&
    typeof candidate.confidence === "number" &&
    typeof candidate.notFound === "boolean"
  );
}

export async function POST(request: Request, context: RouteContext) {
  const { id } = await context.params;

  try {
    const body = (await request.json()) as ChatPaperRequest;
    const question = body.question?.trim();

    if (!question) {
      return errorResponse("请输入问题。");
    }

    const record = await getPaperRecord(id);

    if (!record) {
      return errorResponse("未找到论文记录，请先上传 PDF。", 404);
    }

    if (!record.chunks || record.chunks.length === 0) {
      return errorResponse("还没有建立文献索引，请先点击“建立文献索引”。", 409, true);
    }

    const queryEmbedding = await generateEmbedding(question);
    const retrievedChunks = await retrieveRelevantPaperChunks({
      paperId: id,
      chunks: record.chunks,
      queryEmbedding,
      topK: body.topK ?? 6
    });

    if (retrievedChunks.length === 0 || retrievedChunks[0].similarity < 0.05) {
      return NextResponse.json({
        ok: true,
        answer: "论文原文中未找到足够依据。",
        citations: [],
        confidence: 0,
        notFound: true
      });
    }

    const ragAnswer = await generateJson<RagAnswer>({
      messages: buildAnswerWithCitationsMessages({
        question,
        chunks: retrievedChunks
      }),
      temperature: 0.1,
      maxTokens: 1800,
      validate: isRagAnswer
    });
    const consistency = checkEvidenceConsistency(
      ragAnswer.citations,
      retrievedChunks.map((chunk) => chunk.content)
    );
    const adjustedConfidence =
      consistency.suspiciousCount > 0
        ? Math.min(ragAnswer.confidence, Math.max(0.2, 1 - consistency.suspiciousCount / Math.max(1, consistency.total)))
        : ragAnswer.confidence;

    const now = new Date().toISOString();
    const citationMap = new Map(retrievedChunks.map((chunk, index) => [`C${index + 1}`, chunk]));
    const storedCitations: Citation[] = ragAnswer.citations.map((citation) => {
      const chunk = citationMap.get(citation.id);

      return {
        id: citation.id,
        paperId: id,
        chunkId: chunk?.id ?? "",
        pageNumber: citation.pageNumber,
        text: citation.evidenceText,
        sectionTitle: citation.sectionTitle,
        createdAt: now,
        updatedAt: now
      };
    });

    await appendPaperChatMessages(id, [
      {
        id: randomUUID(),
        paperId: id,
        role: "user",
        content: question,
        citations: [],
        createdAt: now
      },
      {
        id: randomUUID(),
        paperId: id,
        role: "assistant",
        content: ragAnswer.answer,
        citations: storedCitations,
        createdAt: now
      }
    ]);

    return NextResponse.json({
      ok: true,
      answer: ragAnswer.answer,
      citations: ragAnswer.citations,
      confidence: Math.max(0, Math.min(1, adjustedConfidence)),
      notFound: ragAnswer.notFound
    });
  } catch (error) {
    console.error("[BioPaper chat error]", error);

    return errorResponse(error instanceof Error ? error.message : "原文问答失败，请稍后重试。", 500);
  }
}
