import type { SupabaseClient } from "@supabase/supabase-js";
import type { PaperChunk } from "@/src/types/paper";

type ChunkRow = {
  id: string;
  paper_id: string;
  section_id: string;
  section_title: string;
  chunk_index: number;
  content: string;
  page_number: number;
  token_count: number;
  embedding: number[] | string | null;
  created_at: string;
  updated_at: string;
};

type MatchChunkRow = Omit<ChunkRow, "embedding" | "created_at" | "updated_at"> & {
  similarity: number;
};

function parseEmbedding(embedding: number[] | string | null) {
  if (Array.isArray(embedding)) return embedding;
  if (!embedding) return null;

  return embedding
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((value) => Number(value.trim()))
    .filter((value) => Number.isFinite(value));
}

function toChunk(row: ChunkRow): PaperChunk {
  return {
    id: row.id,
    paperId: row.paper_id,
    sectionId: row.section_id,
    sectionTitle: row.section_title,
    chunkIndex: row.chunk_index,
    content: row.content,
    pageNumber: row.page_number,
    tokenCount: row.token_count,
    embedding: parseEmbedding(row.embedding),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function toMatchedChunk(row: MatchChunkRow): PaperChunk & { similarity: number } {
  return {
    id: row.id,
    paperId: row.paper_id,
    sectionId: row.section_id,
    sectionTitle: row.section_title,
    chunkIndex: row.chunk_index,
    content: row.content,
    pageNumber: row.page_number,
    tokenCount: row.token_count,
    embedding: null,
    similarity: row.similarity
  };
}

function toChunkRow(chunk: PaperChunk) {
  return {
    id: chunk.id,
    paper_id: chunk.paperId,
    section_id: chunk.sectionId,
    section_title: chunk.sectionTitle,
    chunk_index: chunk.chunkIndex,
    content: chunk.content,
    page_number: chunk.pageNumber,
    token_count: chunk.tokenCount,
    embedding: chunk.embedding ? `[${chunk.embedding.join(",")}]` : null,
    created_at: chunk.createdAt,
    updated_at: chunk.updatedAt
  };
}

export async function getPaperChunks(supabase: SupabaseClient, paperId: string) {
  const { data, error } = await supabase
    .from("paper_chunks")
    .select("*")
    .eq("paper_id", paperId)
    .order("chunk_index", { ascending: true })
    .returns<ChunkRow[]>();

  if (error) {
    throw new Error(`Failed to fetch chunks: ${error.message}`);
  }

  return (data ?? []).map(toChunk);
}

export async function matchPaperChunks(
  supabase: SupabaseClient,
  input: {
    paperId: string;
    queryEmbedding: number[];
    topK?: number;
  }
) {
  const { data, error } = await supabase
    .rpc("match_paper_chunks", {
      query_embedding: `[${input.queryEmbedding.join(",")}]`,
      target_paper_id: input.paperId,
      match_count: input.topK ?? 6
    })
    .returns<MatchChunkRow[]>();

  if (error) {
    throw new Error(`Failed to match chunks: ${error.message}`);
  }

  const rows = Array.isArray(data) ? (data as MatchChunkRow[]) : [];

  return rows.map(toMatchedChunk);
}

export async function replacePaperChunks(supabase: SupabaseClient, paperId: string, chunks: PaperChunk[]) {
  const { error: deleteError } = await supabase.from("paper_chunks").delete().eq("paper_id", paperId);

  if (deleteError) {
    throw new Error(`Failed to replace chunks: ${deleteError.message}`);
  }

  if (chunks.length === 0) return [];

  const { data, error } = await supabase
    .from("paper_chunks")
    .insert(chunks.map(toChunkRow))
    .select("*")
    .returns<ChunkRow[]>();

  if (error) {
    throw new Error(`Failed to insert chunks: ${error.message}`);
  }

  return (data ?? []).map(toChunk);
}
