import type { SupabaseClient } from "@supabase/supabase-js";
import type { FigureInsight } from "@/src/types/paper";

type FigureInsightRow = {
  id: string;
  paper_id: string;
  figure_label: string;
  caption: string;
  interpretation: string;
  related_results: string;
  page_number: number;
  confidence: number;
  created_at: string;
  updated_at: string;
};

function toFigureInsight(row: FigureInsightRow): FigureInsight {
  return {
    id: row.id,
    paperId: row.paper_id,
    figureLabel: row.figure_label,
    caption: row.caption,
    interpretation: row.interpretation,
    relatedResults: row.related_results,
    pageNumber: row.page_number,
    confidence: Number(row.confidence),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function toFigureInsightRow(insight: FigureInsight) {
  return {
    id: insight.id,
    paper_id: insight.paperId,
    figure_label: insight.figureLabel,
    caption: insight.caption,
    interpretation: insight.interpretation,
    related_results: insight.relatedResults,
    page_number: insight.pageNumber,
    confidence: insight.confidence,
    created_at: insight.createdAt,
    updated_at: insight.updatedAt
  };
}

export async function getFigureInsights(supabase: SupabaseClient, paperId: string) {
  const { data, error } = await supabase
    .from("figure_insights")
    .select("*")
    .eq("paper_id", paperId)
    .order("page_number", { ascending: true })
    .returns<FigureInsightRow[]>();

  if (error) {
    throw new Error(`Failed to fetch figure insights: ${error.message}`);
  }

  return (data ?? []).map(toFigureInsight);
}

export async function replaceFigureInsights(supabase: SupabaseClient, paperId: string, insights: FigureInsight[]) {
  const { error: deleteError } = await supabase.from("figure_insights").delete().eq("paper_id", paperId);

  if (deleteError) {
    throw new Error(`Failed to replace figure insights: ${deleteError.message}`);
  }

  if (insights.length === 0) return [];

  const { data, error } = await supabase
    .from("figure_insights")
    .insert(insights.map(toFigureInsightRow))
    .select("*")
    .returns<FigureInsightRow[]>();

  if (error) {
    throw new Error(`Failed to insert figure insights: ${error.message}`);
  }

  return (data ?? []).map(toFigureInsight);
}
