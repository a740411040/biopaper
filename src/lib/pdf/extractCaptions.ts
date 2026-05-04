import type { FigureCaption, FigureCaptionType } from "@/src/types/paper";

const CAPTION_PATTERN =
  /((?:Supplementary\s+Figure|Extended\s+Data\s+Figure|Figure|Fig\.?|FIGURE|Table|TABLE)\s+\d+[A-Za-z]?)\.?\s+([\s\S]*?)(?=\n\s*(?:Supplementary\s+Figure|Extended\s+Data\s+Figure|Figure|Fig\.?|FIGURE|Table|TABLE)\s+\d+[A-Za-z]?\.?\s+|\n\s*(?:References|Acknowledg|Methods|Results|Discussion)\b|$)/g;

function normalizeText(text: string) {
  return text.replace(/\s+/g, " ").trim();
}

function normalizeLabel(label: string) {
  return label
    .replace(/^Fig\.?/i, "Figure")
    .replace(/^FIGURE/i, "Figure")
    .replace(/^TABLE/i, "Table")
    .replace(/\s+/g, " ")
    .trim();
}

function getCaptionType(label: string): FigureCaptionType {
  if (/^Supplementary\s+Figure/i.test(label)) return "supplementary_figure";
  if (/^Extended\s+Data\s+Figure/i.test(label)) return "extended_data_figure";
  if (/^Table/i.test(label)) return "table";
  return "figure";
}

function estimatePageForOffset(pageTexts: string[], offset: number) {
  let cursor = 0;

  for (let index = 0; index < pageTexts.length; index += 1) {
    cursor += pageTexts[index]?.length ?? 0;

    if (offset <= cursor) {
      return index + 1;
    }
  }

  return Math.max(pageTexts.length, 1);
}

function getNearbyText(fullText: string, start: number, end: number) {
  const before = fullText.slice(Math.max(0, start - 900), start);
  const after = fullText.slice(end, Math.min(fullText.length, end + 900));
  return normalizeText(`${before}\n${after}`).slice(0, 1800);
}

export function extractCaptions(fullText: string, pageTexts: string[]): FigureCaption[] {
  const captions: FigureCaption[] = [];

  for (const match of fullText.matchAll(CAPTION_PATTERN)) {
    const label = match[1];
    const caption = match[2];

    if (!label || !caption || match.index === undefined) {
      continue;
    }

    const normalizedCaption = normalizeText(caption).slice(0, 3500);

    if (normalizedCaption.length < 20) {
      continue;
    }

    captions.push({
      label: normalizeLabel(label),
      caption: normalizedCaption,
      pageNumber: estimatePageForOffset(pageTexts, match.index),
      nearbyText: getNearbyText(fullText, match.index, match.index + match[0].length),
      type: getCaptionType(label)
    });
  }

  return captions.slice(0, 40);
}
