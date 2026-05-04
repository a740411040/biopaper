import type { SupabaseClient } from "@supabase/supabase-js";
import type { CitationHint, PaperSummary } from "@/src/types/paper";

type SummaryRow = {
  id: string;
  paper_id: string;
  background: string;
  objective: string;
  materials: string;
  methods: string;
  results: string;
  conclusion: string;
  innovation: string;
  limitations: string;
  keywords: string[];
  citation_hints: CitationHint[];
  generated_at: string;
  created_at: string;
  updated_at: string;
};

function toSummary(row: SummaryRow): PaperSummary {
  return {
    id: row.id,
    paperId: row.paper_id,
    background: row.background,
    objective: row.objective,
    materials: row.materials,
    methods: row.methods,
    results: row.results,
    conclusion: row.conclusion,
    innovation: row.innovation,
    limitations: row.limitations,
    keywords: row.keywords ?? [],
    citationHints: row.citation_hints ?? [],
    generatedAt: row.generated_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function toSummaryRow(summary: PaperSummary) {
  return {
    id: summary.id,
    paper_id: summary.paperId,
    background: summary.background,
    objective: summary.objective,
    materials: summary.materials,
    methods: summary.methods,
    results: summary.results,
    conclusion: summary.conclusion,
    innovation: summary.innovation,
    limitations: summary.limitations,
    keywords: summary.keywords,
    citation_hints: summary.citationHints,
    generated_at: summary.generatedAt,
    created_at: summary.createdAt,
    updated_at: summary.updatedAt
  };
}

export async function getPaperSummary(supabase: SupabaseClient, paperId: string) {
  const { data, error } = await supabase
    .from("paper_summaries")
    .select("*")
    .eq("paper_id", paperId)
    .maybeSingle<SummaryRow>();

  if (error) {
    throw new Error(`Failed to fetch summary: ${error.message}`);
  }

  return data ? toSummary(data) : null;
}

export async function upsertPaperSummary(supabase: SupabaseClient, summary: PaperSummary) {
  const { data, error } = await supabase
    .from("paper_summaries")
    .upsert(toSummaryRow(summary), { onConflict: "paper_id" })
    .select("*")
    .single<SummaryRow>();

  if (error) {
    throw new Error(`Failed to upsert summary: ${error.message}`);
  }

  return toSummary(data);
}
