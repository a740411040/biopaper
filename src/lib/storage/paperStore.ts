import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { getPaperChatMessages, appendChatMessages as appendSupabaseChatMessages } from "@/src/lib/db/chats";
import { getPaperChunks, replacePaperChunks } from "@/src/lib/db/chunks";
import { getPaperEntities, replacePaperEntities } from "@/src/lib/db/entities";
import { getFigureInsights, replaceFigureInsights } from "@/src/lib/db/figures";
import { getPaperById, updatePaperStatus, upsertPaper } from "@/src/lib/db/papers";
import { getLatestResearchRelevance, upsertResearchRelevance } from "@/src/lib/db/researchRelevance";
import { getPaperSections, replacePaperSections } from "@/src/lib/db/sections";
import { getPaperSummary, upsertPaperSummary } from "@/src/lib/db/summaries";
import { extractCaptions } from "@/src/lib/pdf/extractCaptions";
import { createSupabaseServerClient } from "@/src/lib/supabase/server";
import type { ChatMessage } from "@/src/types/chat";
import type { BioEntity } from "@/src/types/entity";
import type {
  FigureCaption,
  FigureInsight,
  Paper,
  PaperChunk,
  PaperSection,
  PaperSummary,
  ParsedPdfResult,
  ResearchRelevance,
  StoredPaperRecord
} from "@/src/types/paper";

const DATA_DIR = path.join(process.cwd(), ".data");
const PAPERS_DIR = path.join(DATA_DIR, "papers");
const UPLOADS_DIR = path.join(DATA_DIR, "uploads");
const DEFAULT_STORAGE_BUCKET = "biopaper-pdfs";

type StoredPaperRecordWithMessages = StoredPaperRecord;

export async function ensureStorageDirs() {
  await mkdir(PAPERS_DIR, { recursive: true });
  await mkdir(UPLOADS_DIR, { recursive: true });
}

export function createPaperId() {
  return randomUUID();
}

export function getUploadPath(paperId: string, fileName: string) {
  const safeFileName = fileName.replace(/[^\w.\-]+/g, "_");
  return path.join(UPLOADS_DIR, `${paperId}-${safeFileName}`);
}

function getStorageObjectPath(paperId: string, fileName: string) {
  const safeFileName = fileName.replace(/[^\w.\-]+/g, "_");
  return `${paperId}/${Date.now()}-${safeFileName}`;
}

function getPaperRecordPath(paperId: string) {
  return path.join(PAPERS_DIR, `${paperId}.json`);
}

function getSupabaseClient() {
  return createSupabaseServerClient();
}

function warnAndFallback(action: string, error: unknown) {
  console.warn(`[BioPaper storage] Supabase ${action} failed. Falling back to local mock store.`, error);
}

export function buildPaperSections(paperId: string, parseResult: ParsedPdfResult): PaperSection[] {
  return parseResult.possibleSections.map((section) => ({
    id: randomUUID(),
    paperId,
    sectionType: section.sectionType,
    title: section.title,
    content: section.content,
    pageStart: section.pageStart,
    pageEnd: section.pageEnd,
    order: section.order
  }));
}

function createParseResultFromStoredData(paper: Paper, sections: PaperSection[]): ParsedPdfResult {
  const fullText = sections.map((section) => `${section.title}\n${section.content}`).join("\n\n");

  return {
    fullText,
    pageTexts: [],
    estimatedPageCount: paper.pageCount,
    detectedTitle: paper.title,
    detectedAuthors: paper.authors,
    detectedAbstract: paper.abstract,
    detectedDoi: paper.doi,
    detectedYear: paper.year,
    possibleSections: sections.map((section) => ({
      sectionType: section.sectionType,
      title: section.title,
      content: section.content,
      pageStart: section.pageStart,
      pageEnd: section.pageEnd,
      order: section.order
    }))
  };
}

async function readLocalPaperRecord(paperId: string) {
  try {
    const content = await readFile(getPaperRecordPath(paperId), "utf8");
    return JSON.parse(content) as StoredPaperRecordWithMessages;
  } catch {
    return null;
  }
}

async function writeLocalPaperRecord(paperId: string, record: StoredPaperRecordWithMessages) {
  await ensureStorageDirs();
  await writeFile(getPaperRecordPath(paperId), JSON.stringify(record, null, 2), "utf8");
}

async function getSupabasePaperRecord(paperId: string) {
  const supabase = getSupabaseClient();

  if (!supabase) return null;

  const paper = await getPaperById(supabase, paperId);

  if (!paper) return null;

  const [sections, chunks, summary, entities, figureInsights, chatMessages, researchRelevance] = await Promise.all([
    getPaperSections(supabase, paperId),
    getPaperChunks(supabase, paperId),
    getPaperSummary(supabase, paperId),
    getPaperEntities(supabase, paperId),
    getFigureInsights(supabase, paperId),
    getPaperChatMessages(supabase, paperId),
    getLatestResearchRelevance(supabase, paperId)
  ]);
  const parseResult = createParseResultFromStoredData(paper, sections);
  const captions = extractCaptions(parseResult.fullText, parseResult.pageTexts);

  return {
    paper,
    parseResult,
    sections,
    chunks,
    summary,
    entities,
    captions,
    figureInsights,
    chatMessages,
    researchRelevance
  } satisfies StoredPaperRecordWithMessages;
}

export async function saveUploadedPaperRecord(input: {
  paperId: string;
  fileName: string;
  fileUrl: string;
  parseResult: ParsedPdfResult;
}) {
  await ensureStorageDirs();

  const now = new Date().toISOString();
  const paper: Paper = {
    id: input.paperId,
    title: input.parseResult.detectedTitle,
    authors: input.parseResult.detectedAuthors,
    journal: "待识别",
    year: input.parseResult.detectedYear ?? new Date().getFullYear(),
    doi: input.parseResult.detectedDoi,
    abstract: input.parseResult.detectedAbstract,
    uploadedAt: now,
    status: "parsed",
    fileName: input.fileName,
    fileUrl: input.fileUrl,
    pageCount: input.parseResult.estimatedPageCount,
    createdAt: now,
    updatedAt: now
  };
  const sections = buildPaperSections(input.paperId, input.parseResult);
  const captions = extractCaptions(input.parseResult.fullText, input.parseResult.pageTexts);
  const record: StoredPaperRecordWithMessages = {
    paper,
    parseResult: input.parseResult,
    sections,
    chunks: [],
    summary: null,
    entities: [],
    captions,
    figureInsights: [],
    researchRelevance: null,
    chatMessages: []
  };
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      await upsertPaper(supabase, paper);
      await replacePaperSections(supabase, input.paperId, sections);
      return record;
    } catch (error) {
      warnAndFallback("save uploaded paper", error);
    }
  }

  await writeLocalPaperRecord(input.paperId, record);
  return record;
}

export async function getPaperRecord(paperId: string) {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      const record = await getSupabasePaperRecord(paperId);
      if (record) return record;
    } catch (error) {
      warnAndFallback("get paper record", error);
    }
  }

  return readLocalPaperRecord(paperId);
}

export async function savePaperSummary(paperId: string, summary: PaperSummary) {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      await upsertPaperSummary(supabase, summary);
      await updatePaperStatus(supabase, paperId, "completed");
      return getPaperRecord(paperId);
    } catch (error) {
      warnAndFallback("save summary", error);
    }
  }

  const record = await readLocalPaperRecord(paperId);
  if (!record) return null;

  const now = new Date().toISOString();
  const nextRecord: StoredPaperRecordWithMessages = {
    ...record,
    paper: {
      ...record.paper,
      status: "completed",
      updatedAt: now
    },
    summary
  };

  await writeLocalPaperRecord(paperId, nextRecord);
  return nextRecord;
}

export async function savePaperEntities(paperId: string, entities: BioEntity[]) {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      await replacePaperEntities(supabase, paperId, entities);
      return getPaperRecord(paperId);
    } catch (error) {
      warnAndFallback("save entities", error);
    }
  }

  const record = await readLocalPaperRecord(paperId);
  if (!record) return null;

  const nextRecord: StoredPaperRecordWithMessages = {
    ...record,
    paper: {
      ...record.paper,
      updatedAt: new Date().toISOString()
    },
    entities
  };

  await writeLocalPaperRecord(paperId, nextRecord);
  return nextRecord;
}

export async function savePaperChunks(paperId: string, chunks: PaperChunk[]) {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      await replacePaperChunks(supabase, paperId, chunks);
      await updatePaperStatus(supabase, paperId, "indexed");
      return getPaperRecord(paperId);
    } catch (error) {
      warnAndFallback("save chunks", error);
    }
  }

  const record = await readLocalPaperRecord(paperId);
  if (!record) return null;

  const nextRecord: StoredPaperRecordWithMessages = {
    ...record,
    paper: {
      ...record.paper,
      status: "indexed",
      updatedAt: new Date().toISOString()
    },
    chunks
  };

  await writeLocalPaperRecord(paperId, nextRecord);
  return nextRecord;
}

export async function savePaperCaptions(paperId: string, captions: FigureCaption[]) {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      return getPaperRecord(paperId);
    } catch (error) {
      warnAndFallback("save captions", error);
    }
  }

  const record = await readLocalPaperRecord(paperId);
  if (!record) return null;

  const nextRecord: StoredPaperRecordWithMessages = {
    ...record,
    paper: {
      ...record.paper,
      updatedAt: new Date().toISOString()
    },
    captions
  };

  await writeLocalPaperRecord(paperId, nextRecord);
  return nextRecord;
}

export async function saveFigureInsights(paperId: string, figureInsights: FigureInsight[]) {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      await replaceFigureInsights(supabase, paperId, figureInsights);
      return getPaperRecord(paperId);
    } catch (error) {
      warnAndFallback("save figure insights", error);
    }
  }

  const record = await readLocalPaperRecord(paperId);
  if (!record) return null;

  const nextRecord: StoredPaperRecordWithMessages = {
    ...record,
    paper: {
      ...record.paper,
      updatedAt: new Date().toISOString()
    },
    figureInsights
  };

  await writeLocalPaperRecord(paperId, nextRecord);
  return nextRecord;
}

export async function saveResearchRelevance(paperId: string, researchRelevance: ResearchRelevance) {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      await upsertResearchRelevance(supabase, researchRelevance);
      return getPaperRecord(paperId);
    } catch (error) {
      warnAndFallback("save research relevance", error);
    }
  }

  const record = await readLocalPaperRecord(paperId);

  if (!record) return null;

  const nextRecord: StoredPaperRecordWithMessages = {
    ...record,
    paper: {
      ...record.paper,
      updatedAt: new Date().toISOString()
    },
    researchRelevance
  };

  await writeLocalPaperRecord(paperId, nextRecord);
  return nextRecord;
}

export async function appendPaperChatMessages(paperId: string, messages: ChatMessage[]) {
  const supabase = getSupabaseClient();

  if (supabase) {
    try {
      await appendSupabaseChatMessages(supabase, messages);
      return getPaperRecord(paperId);
    } catch (error) {
      warnAndFallback("append chat messages", error);
    }
  }

  const record = await readLocalPaperRecord(paperId);
  if (!record) return null;

  const nextRecord: StoredPaperRecordWithMessages = {
    ...record,
    paper: {
      ...record.paper,
      updatedAt: new Date().toISOString()
    },
    chatMessages: [...(record.chatMessages ?? []), ...messages]
  };

  await writeLocalPaperRecord(paperId, nextRecord);
  return nextRecord;
}

export async function saveUploadedFile(input: {
  paperId: string;
  fileName: string;
  buffer: Buffer;
}) {
  const supabase = getSupabaseClient();

  if (supabase) {
    const bucket = process.env.SUPABASE_STORAGE_BUCKET || DEFAULT_STORAGE_BUCKET;
    const objectPath = getStorageObjectPath(input.paperId, input.fileName);

    try {
      const { error } = await supabase.storage.from(bucket).upload(objectPath, input.buffer, {
        contentType: "application/pdf",
        upsert: true
      });

      if (error) {
        throw new Error(error.message);
      }

      if (process.env.SUPABASE_STORAGE_PUBLIC === "true") {
        const { data } = supabase.storage.from(bucket).getPublicUrl(objectPath);
        return data.publicUrl;
      }

      return `supabase://${bucket}/${objectPath}`;
    } catch (error) {
      warnAndFallback("upload PDF to Supabase Storage", error);
    }
  }

  await ensureStorageDirs();
  const uploadPath = getUploadPath(input.paperId, input.fileName);
  await writeFile(uploadPath, input.buffer);

  return uploadPath;
}
