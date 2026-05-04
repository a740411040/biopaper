import type { BioEntity } from "@/src/types/entity";

export type PaperStatus = "uploaded" | "parsing" | "parsed" | "indexing" | "indexed" | "analyzing" | "completed" | "failed";

export type PaperSectionType =
  | "title"
  | "abstract"
  | "introduction"
  | "methods"
  | "results"
  | "discussion"
  | "conclusion"
  | "references"
  | "figure"
  | "supplementary"
  | "other";

export type FigureCaptionType = "figure" | "table" | "supplementary_figure" | "extended_data_figure";

export type Paper = {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  doi: string | null;
  abstract: string;
  uploadedAt: string;
  status: PaperStatus;
  fileName: string;
  fileUrl: string;
  pageCount: number;
  createdAt?: string;
  updatedAt?: string;
};

export type PaperSection = {
  id: string;
  paperId: string;
  sectionType: PaperSectionType;
  title: string;
  content: string;
  pageStart: number;
  pageEnd: number;
  order: number;
  createdAt?: string;
  updatedAt?: string;
};

export type DetectedPdfSection = Pick<
  PaperSection,
  "sectionType" | "title" | "content" | "pageStart" | "pageEnd" | "order"
>;

export type PaperChunk = {
  id: string;
  paperId: string;
  sectionId: string;
  sectionTitle: string;
  chunkIndex: number;
  content: string;
  pageNumber: number;
  tokenCount: number;
  embedding: number[] | null;
  createdAt?: string;
  updatedAt?: string;
};

export type ParsedPdfResult = {
  fullText: string;
  pageTexts: string[];
  estimatedPageCount: number;
  detectedTitle: string;
  detectedAuthors: string[];
  detectedAbstract: string;
  detectedDoi: string | null;
  detectedYear: number | null;
  possibleSections: DetectedPdfSection[];
};

export type FigureCaption = {
  label: string;
  caption: string;
  pageNumber: number;
  nearbyText: string;
  type: FigureCaptionType;
};

export type CitationHint = {
  claim: string;
  evidenceText: string;
  sectionTitle: string;
  pageNumber: number;
};

export type PaperSummary = {
  id: string;
  paperId: string;
  background: string;
  objective: string;
  materials: string;
  methods: string;
  results: string;
  conclusion: string;
  innovation: string;
  limitations: string;
  keywords: string[];
  citationHints: CitationHint[];
  generatedAt: string;
  createdAt?: string;
  updatedAt?: string;
};

export type FigureInsight = {
  id: string;
  paperId: string;
  figureLabel: string;
  caption: string;
  interpretation: string;
  relatedResults: string;
  pageNumber: number;
  confidence: number;
  createdAt?: string;
  updatedAt?: string;
};

export type StoredPaperRecord = {
  paper: Paper;
  parseResult: ParsedPdfResult;
  sections: PaperSection[];
  chunks?: PaperChunk[] | null;
  summary?: PaperSummary | null;
  entities?: BioEntity[] | null;
  captions?: FigureCaption[] | null;
  figureInsights?: FigureInsight[] | null;
  chatMessages?: import("@/src/types/chat").ChatMessage[] | null;
  researchRelevance?: ResearchRelevance | null;
};

export type Citation = {
  id: string;
  paperId: string;
  chunkId: string;
  pageNumber: number;
  text: string;
  sectionTitle: string;
  createdAt?: string;
  updatedAt?: string;
};

export type ResearchRelevance = {
  id: string;
  paperId: string;
  userResearchTopic: string;
  relevanceSummary: string;
  usefulMethods: string[];
  usefulGenes: string[];
  usefulMetabolites: string[];
  possibleHypotheses: string[];
  followUpExperiments: string[];
  cautionPoints: string[];
  citations: CitationHint[];
  createdAt?: string;
  updatedAt?: string;
};

export const paperStatusLabels: Record<PaperStatus, string> = {
  uploaded: "已上传",
  parsing: "解析中",
  parsed: "文本解析完成",
  indexing: "索引构建中",
  indexed: "索引已建立",
  analyzing: "AI 分析中",
  completed: "分析完成",
  failed: "分析失败"
};
