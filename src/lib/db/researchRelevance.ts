import type { SupabaseClient } from "@supabase/supabase-js";
import type { CitationHint, ResearchRelevance } from "@/src/types/paper";

type ResearchRelevanceRow = {
  id: string;
  paper_id: string;
  user_research_topic: string;
  relevance_summary: string;
  useful_methods: string[];
  useful_genes: string[];
  useful_metabolites: string[];
  possible_hypotheses: string[];
  follow_up_experiments: string[];
  caution_points: string[];
  citations: CitationHint[];
  created_at: string;
  updated_at: string;
};

function toResearchRelevance(row: ResearchRelevanceRow): ResearchRelevance {
  return {
    id: row.id,
    paperId: row.paper_id,
    userResearchTopic: row.user_research_topic,
    relevanceSummary: row.relevance_summary,
    usefulMethods: row.useful_methods ?? [],
    usefulGenes: row.useful_genes ?? [],
    usefulMetabolites: row.useful_metabolites ?? [],
    possibleHypotheses: row.possible_hypotheses ?? [],
    followUpExperiments: row.follow_up_experiments ?? [],
    cautionPoints: row.caution_points ?? [],
    citations: row.citations ?? [],
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function toResearchRelevanceRow(researchRelevance: ResearchRelevance) {
  return {
    id: researchRelevance.id,
    paper_id: researchRelevance.paperId,
    user_research_topic: researchRelevance.userResearchTopic,
    relevance_summary: researchRelevance.relevanceSummary,
    useful_methods: researchRelevance.usefulMethods,
    useful_genes: researchRelevance.usefulGenes,
    useful_metabolites: researchRelevance.usefulMetabolites,
    possible_hypotheses: researchRelevance.possibleHypotheses,
    follow_up_experiments: researchRelevance.followUpExperiments,
    caution_points: researchRelevance.cautionPoints,
    citations: researchRelevance.citations,
    created_at: researchRelevance.createdAt,
    updated_at: researchRelevance.updatedAt
  };
}

export async function getLatestResearchRelevance(supabase: SupabaseClient, paperId: string) {
  const { data, error } = await supabase
    .from("research_relevance")
    .select("*")
    .eq("paper_id", paperId)
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle<ResearchRelevanceRow>();

  if (error) {
    throw new Error(`Failed to fetch research relevance: ${error.message}`);
  }

  return data ? toResearchRelevance(data) : null;
}

export async function upsertResearchRelevance(supabase: SupabaseClient, researchRelevance: ResearchRelevance) {
  const { data, error } = await supabase
    .from("research_relevance")
    .upsert(toResearchRelevanceRow(researchRelevance))
    .select("*")
    .single<ResearchRelevanceRow>();

  if (error) {
    throw new Error(`Failed to upsert research relevance: ${error.message}`);
  }

  return toResearchRelevance(data);
}
