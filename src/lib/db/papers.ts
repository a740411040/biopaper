import type { SupabaseClient } from "@supabase/supabase-js";
import type { Paper, PaperStatus } from "@/src/types/paper";

type PaperRow = {
  id: string;
  title: string;
  authors: string[] | null;
  journal: string | null;
  year: number | null;
  doi: string | null;
  abstract: string | null;
  uploaded_at: string;
  status: PaperStatus;
  file_name: string;
  file_url: string;
  page_count: number;
  created_at: string;
  updated_at: string;
};

function toPaper(row: PaperRow): Paper {
  return {
    id: row.id,
    title: row.title,
    authors: row.authors ?? [],
    journal: row.journal ?? "待识别",
    year: row.year ?? new Date(row.uploaded_at).getFullYear(),
    doi: row.doi,
    abstract: row.abstract ?? "",
    uploadedAt: row.uploaded_at,
    status: row.status,
    fileName: row.file_name,
    fileUrl: row.file_url,
    pageCount: row.page_count,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function toPaperRow(paper: Paper) {
  return {
    id: paper.id,
    title: paper.title,
    authors: paper.authors,
    journal: paper.journal,
    year: paper.year,
    doi: paper.doi,
    abstract: paper.abstract,
    uploaded_at: paper.uploadedAt,
    status: paper.status,
    file_name: paper.fileName,
    file_url: paper.fileUrl,
    page_count: paper.pageCount,
    created_at: paper.createdAt,
    updated_at: paper.updatedAt
  };
}

export async function getPaperById(supabase: SupabaseClient, paperId: string) {
  const { data, error } = await supabase.from("papers").select("*").eq("id", paperId).maybeSingle<PaperRow>();

  if (error) {
    throw new Error(`Failed to fetch paper: ${error.message}`);
  }

  return data ? toPaper(data) : null;
}

export async function upsertPaper(supabase: SupabaseClient, paper: Paper) {
  const { data, error } = await supabase.from("papers").upsert(toPaperRow(paper)).select("*").single<PaperRow>();

  if (error) {
    throw new Error(`Failed to upsert paper: ${error.message}`);
  }

  return toPaper(data);
}

export async function updatePaperStatus(supabase: SupabaseClient, paperId: string, status: PaperStatus) {
  const { data, error } = await supabase
    .from("papers")
    .update({
      status,
      updated_at: new Date().toISOString()
    })
    .eq("id", paperId)
    .select("*")
    .single<PaperRow>();

  if (error) {
    throw new Error(`Failed to update paper status: ${error.message}`);
  }

  return toPaper(data);
}
