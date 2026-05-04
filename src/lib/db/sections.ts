import type { SupabaseClient } from "@supabase/supabase-js";
import type { PaperSection, PaperSectionType } from "@/src/types/paper";

type SectionRow = {
  id: string;
  paper_id: string;
  section_type: PaperSectionType;
  title: string;
  content: string;
  page_start: number;
  page_end: number;
  section_order: number;
  created_at: string;
  updated_at: string;
};

function toSection(row: SectionRow): PaperSection {
  return {
    id: row.id,
    paperId: row.paper_id,
    sectionType: row.section_type,
    title: row.title,
    content: row.content,
    pageStart: row.page_start,
    pageEnd: row.page_end,
    order: row.section_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function toSectionRow(section: PaperSection) {
  return {
    id: section.id,
    paper_id: section.paperId,
    section_type: section.sectionType,
    title: section.title,
    content: section.content,
    page_start: section.pageStart,
    page_end: section.pageEnd,
    section_order: section.order,
    created_at: section.createdAt,
    updated_at: section.updatedAt
  };
}

export async function getPaperSections(supabase: SupabaseClient, paperId: string) {
  const { data, error } = await supabase
    .from("paper_sections")
    .select("*")
    .eq("paper_id", paperId)
    .order("section_order", { ascending: true })
    .returns<SectionRow[]>();

  if (error) {
    throw new Error(`Failed to fetch sections: ${error.message}`);
  }

  return (data ?? []).map(toSection);
}

export async function replacePaperSections(supabase: SupabaseClient, paperId: string, sections: PaperSection[]) {
  const { error: deleteError } = await supabase.from("paper_sections").delete().eq("paper_id", paperId);

  if (deleteError) {
    throw new Error(`Failed to replace sections: ${deleteError.message}`);
  }

  if (sections.length === 0) return [];

  const { data, error } = await supabase
    .from("paper_sections")
    .insert(sections.map(toSectionRow))
    .select("*")
    .returns<SectionRow[]>();

  if (error) {
    throw new Error(`Failed to insert sections: ${error.message}`);
  }

  return (data ?? []).map(toSection);
}
