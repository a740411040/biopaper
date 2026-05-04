import { NextResponse } from "next/server";
import { generateEmbeddings } from "@/src/lib/ai/embedding";
import { chunkPaperSections } from "@/src/lib/rag/chunkText";
import { getPaperRecord, savePaperChunks } from "@/src/lib/storage/paperStore";

export const runtime = "nodejs";
export const maxDuration = 120;

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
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

export async function POST(_request: Request, context: RouteContext) {
  const { id } = await context.params;

  try {
    const record = await getPaperRecord(id);

    if (!record) {
      return errorResponse("未找到论文记录，请先上传并解析 PDF。", 404);
    }

    const chunks = chunkPaperSections(record.sections);

    if (chunks.length === 0) {
      return errorResponse("没有可索引的论文文本，请检查 PDF 解析结果。", 400);
    }

    const embeddings = await generateEmbeddings(chunks.map((chunk) => chunk.content));
    const indexedChunks = chunks.map((chunk, index) => ({
      ...chunk,
      embedding: embeddings[index]
    }));

    await savePaperChunks(id, indexedChunks);

    return NextResponse.json({
      ok: true,
      chunkCount: indexedChunks.length,
      chunks: indexedChunks
    });
  } catch (error) {
    console.error("[BioPaper index error]", error);

    return errorResponse(error instanceof Error ? error.message : "文献索引建立失败。", 500);
  }
}
