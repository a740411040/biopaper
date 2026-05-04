import { PDFParse } from "pdf-parse";
import { extractMetadata } from "@/src/lib/pdf/extractMetadata";
import { detectSections } from "@/src/lib/pdf/sectionDetector";
import type { ParsedPdfResult } from "@/src/types/paper";

function normalizeText(text: string) {
  return text
    .replace(/\r/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export async function parsePdf(buffer: Buffer): Promise<ParsedPdfResult> {
  const parser = new PDFParse({ data: buffer });

  try {
    const textResult = await parser.getText();
    const pageTexts = textResult.pages
      .sort((a, b) => a.num - b.num)
      .map((page) => normalizeText(page.text))
      .filter(Boolean);
    const fullText = normalizeText(textResult.text || pageTexts.join("\n\n"));
    const estimatedPageCount = textResult.total || pageTexts.length || 1;
    const metadata = extractMetadata(fullText, pageTexts);
    const possibleSections = detectSections(fullText, pageTexts);

    return {
      fullText,
      pageTexts,
      estimatedPageCount,
      possibleSections,
      ...metadata
    };
  } finally {
    await parser.destroy();
  }
}
