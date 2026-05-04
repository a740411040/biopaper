import type { ChatMessage } from "@/src/types/chat";
import type { RagAnswer } from "@/src/types/chat";
import type { BioEntity } from "@/src/types/entity";
import type {
  FigureInsight,
  Paper,
  PaperChunk,
  FigureCaption,
  ParsedPdfResult,
  PaperSection,
  PaperSummary,
  ResearchRelevance
} from "@/src/types/paper";

export type ApiResponse<T> = {
  data: T | null;
  error: string | null;
};

export type PaperAnalysisBundle = {
  paper: Paper;
  sections: PaperSection[];
  chunks: PaperChunk[];
  summary: PaperSummary | null;
  entities: BioEntity[];
  captions: FigureCaption[];
  figureInsights: FigureInsight[];
  chatMessages: ChatMessage[];
  researchRelevance: ResearchRelevance | null;
};

export type UploadPaperRequest = {
  fileName: string;
  fileSize: number;
  mimeType: "application/pdf";
};

export type UploadPaperResponse = {
  ok: true;
  paperId: string;
  paper: Paper;
  metadata: {
    title: string;
    authors: string[];
    abstract: string;
    doi: string | null;
    year: number;
    pageCount: number;
  };
  parseResult: Pick<
    ParsedPdfResult,
    | "fullText"
    | "pageTexts"
    | "estimatedPageCount"
    | "detectedTitle"
    | "detectedAbstract"
    | "possibleSections"
  >;
};

export type UploadPaperErrorResponse = {
  ok: false;
  error: string;
};

export type AnalyzePaperRequest = {
  paperId: string;
};

export type AnalyzePaperResponse = PaperAnalysisBundle;

export type AskPaperRequest = {
  paperId: string;
  question: string;
};

export type AskPaperResponse = {
  message: ChatMessage;
};

export type SummarizePaperRequest = {
  paperId?: string;
  paperTitle?: string;
  abstract?: string;
  sections?: PaperSection[];
  fullText?: string;
  selectedText?: string;
};

export type SummarizePaperResponse = {
  ok: true;
  summary: PaperSummary;
};

export type SummarizePaperErrorResponse = {
  ok: false;
  error: string;
};

export type ExtractEntitiesRequest = {
  paperId?: string;
  paperTitle?: string;
  abstract?: string;
  sections?: PaperSection[];
  fullText?: string;
  selectedText?: string;
};

export type ExtractEntitiesResponse = {
  ok: true;
  entities: BioEntity[];
};

export type ExtractEntitiesErrorResponse = {
  ok: false;
  error: string;
};

export type IndexPaperResponse = {
  ok: true;
  chunkCount: number;
  chunks: PaperChunk[];
};

export type IndexPaperErrorResponse = {
  ok: false;
  error: string;
};

export type ChatPaperRequest = {
  question: string;
  topK?: number;
};

export type ChatPaperResponse = {
  ok: true;
  answer: string;
  citations: RagAnswer["citations"];
  confidence: number;
  notFound: boolean;
};

export type ChatPaperErrorResponse = {
  ok: false;
  error: string;
  needsIndex?: boolean;
};

export type FigureInsightsRequest = {
  paperId?: string;
  paperTitle?: string;
  abstract?: string;
  captions?: import("@/src/types/paper").FigureCaption[];
  sections?: PaperSection[];
};

export type FigureInsightsResponse = {
  ok: true;
  captions: import("@/src/types/paper").FigureCaption[];
  figureInsights: FigureInsight[];
};

export type FigureInsightsErrorResponse = {
  ok: false;
  error: string;
};

export type ResearchRelevanceRequest = {
  userResearchTopic: string;
  paperSummary?: PaperSummary | null;
  bioEntities?: BioEntity[];
  sections?: PaperSection[];
};

export type ResearchRelevanceResponse = {
  ok: true;
  researchRelevance: ResearchRelevance;
};

export type ResearchRelevanceErrorResponse = {
  ok: false;
  error: string;
};
