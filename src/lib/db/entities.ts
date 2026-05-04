import type { SupabaseClient } from "@supabase/supabase-js";
import type { BioEntity, BioEntityType } from "@/src/types/entity";

type EntityRow = {
  id: string;
  paper_id: string;
  name: string;
  type: BioEntityType;
  normalized_name: string;
  description: string;
  evidence_text: string;
  section_title: string;
  page_number: number;
  confidence: number;
  created_at: string;
  updated_at: string;
};

function toEntity(row: EntityRow): BioEntity {
  return {
    id: row.id,
    paperId: row.paper_id,
    name: row.name,
    type: row.type,
    normalizedName: row.normalized_name,
    description: row.description,
    evidenceText: row.evidence_text,
    sectionTitle: row.section_title,
    pageNumber: row.page_number,
    confidence: Number(row.confidence),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function toEntityRow(entity: BioEntity) {
  return {
    id: entity.id,
    paper_id: entity.paperId,
    name: entity.name,
    type: entity.type,
    normalized_name: entity.normalizedName,
    description: entity.description,
    evidence_text: entity.evidenceText,
    section_title: entity.sectionTitle,
    page_number: entity.pageNumber,
    confidence: entity.confidence,
    created_at: entity.createdAt,
    updated_at: entity.updatedAt
  };
}

export async function getPaperEntities(supabase: SupabaseClient, paperId: string) {
  const { data, error } = await supabase
    .from("bio_entities")
    .select("*")
    .eq("paper_id", paperId)
    .order("confidence", { ascending: false })
    .returns<EntityRow[]>();

  if (error) {
    throw new Error(`Failed to fetch entities: ${error.message}`);
  }

  return (data ?? []).map(toEntity);
}

export async function replacePaperEntities(supabase: SupabaseClient, paperId: string, entities: BioEntity[]) {
  const { error: deleteError } = await supabase.from("bio_entities").delete().eq("paper_id", paperId);

  if (deleteError) {
    throw new Error(`Failed to replace entities: ${deleteError.message}`);
  }

  if (entities.length === 0) return [];

  const { data, error } = await supabase
    .from("bio_entities")
    .insert(entities.map(toEntityRow))
    .select("*")
    .returns<EntityRow[]>();

  if (error) {
    throw new Error(`Failed to insert entities: ${error.message}`);
  }

  return (data ?? []).map(toEntity);
}
