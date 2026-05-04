import { randomUUID } from "node:crypto";
import type { PaperChunk, PaperSection } from "@/src/types/paper";

const TARGET_CHARS = 4200;
const MIN_CHARS = 2600;
const OVERLAP_CHARS = 450;

function estimateTokenCount(text: string) {
  return Math.ceil(text.length / 4);
}

function splitIntoSentences(text: string) {
  return text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?。！？])\s+/)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

function createSectionChunks(section: PaperSection, startIndex: number): PaperChunk[] {
  const sentences = splitIntoSentences(section.content);
  const chunks: PaperChunk[] = [];
  let buffer = "";
  let chunkIndex = startIndex;

  const pushChunk = (content: string) => {
    const trimmed = content.trim();

    if (!trimmed) return;

    chunks.push({
      id: randomUUID(),
      paperId: section.paperId,
      sectionId: section.id,
      sectionTitle: section.title,
      chunkIndex,
      content: trimmed,
      pageNumber: section.pageStart,
      tokenCount: estimateTokenCount(trimmed),
      embedding: null
    });
    chunkIndex += 1;
  };

  sentences.forEach((sentence) => {
    const next = buffer ? `${buffer} ${sentence}` : sentence;

    if (next.length >= TARGET_CHARS && buffer.length >= MIN_CHARS) {
      pushChunk(buffer);
      const overlap = buffer.slice(Math.max(0, buffer.length - OVERLAP_CHARS));
      buffer = `${overlap} ${sentence}`;
      return;
    }

    buffer = next;
  });

  pushChunk(buffer);

  return chunks;
}

export function chunkPaperSections(sections: PaperSection[]) {
  let chunkIndex = 0;
  const sortedSections = [...sections].sort((a, b) => a.order - b.order);
  const chunks: PaperChunk[] = [];

  sortedSections.forEach((section) => {
    if (!section.content.trim()) return;

    const sectionChunks = createSectionChunks(section, chunkIndex);
    chunks.push(...sectionChunks);
    chunkIndex += sectionChunks.length;
  });

  return chunks;
}
