import type { PaperChunk } from "@/src/types/paper";
import { cosineSimilarity } from "@/src/lib/rag/cosineSimilarity";
import { matchPaperChunks } from "@/src/lib/db/chunks";
import { createSupabaseServerClient } from "@/src/lib/supabase/server";

export type RetrievedChunk = PaperChunk & {
  similarity: number;
};

export function retrieveRelevantChunks(input: {
  chunks: PaperChunk[];
  queryEmbedding: number[];
  topK?: number;
}) {
  const topK = input.topK ?? 6;

  return input.chunks
    .filter((chunk): chunk is PaperChunk & { embedding: number[] } => Array.isArray(chunk.embedding))
    .map((chunk) => ({
      ...chunk,
      similarity: cosineSimilarity(input.queryEmbedding, chunk.embedding)
    }))
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, topK) satisfies RetrievedChunk[];
}

export async function retrieveRelevantPaperChunks(input: {
  paperId: string;
  chunks: PaperChunk[];
  queryEmbedding: number[];
  topK?: number;
}): Promise<RetrievedChunk[]> {
  const supabase = createSupabaseServerClient();

  if (supabase) {
    try {
      const matchedChunks = await matchPaperChunks(supabase, {
        paperId: input.paperId,
        queryEmbedding: input.queryEmbedding,
        topK: input.topK
      });

      if (matchedChunks.length > 0) {
        return matchedChunks satisfies RetrievedChunk[];
      }
    } catch (error) {
      console.warn("[BioPaper RAG] Supabase vector search failed. Falling back to local cosine search.", error);
    }
  }

  return retrieveRelevantChunks({
    chunks: input.chunks,
    queryEmbedding: input.queryEmbedding,
    topK: input.topK
  });
}
