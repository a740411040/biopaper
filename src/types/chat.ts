import type { Citation } from "@/src/types/paper";

export type ChatRole = "user" | "assistant" | "system";

export type RagCitation = {
  id: string;
  chunkId?: string;
  pageNumber: number;
  sectionTitle: string;
  evidenceText: string;
};

export type RagAnswer = {
  answer: string;
  citations: RagCitation[];
  confidence: number;
  notFound: boolean;
};

export type ChatMessage = {
  id: string;
  paperId: string;
  role: ChatRole;
  content: string;
  citations: Citation[];
  createdAt: string;
  updatedAt?: string;
};
