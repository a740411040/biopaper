import type { ParsedPdfResult } from "@/src/types/paper";

const DOI_PATTERN = /\b10\.\d{4,9}\/[-._;()/:A-Z0-9]+\b/i;
const YEAR_PATTERN = /\b(19|20)\d{2}\b/;

function cleanLine(line: string) {
  return line.replace(/\s+/g, " ").trim();
}

function extractTitle(lines: string[]) {
  const ignored = /^(abstract|introduction|keywords?|doi|www\.|http|journal|article)$/i;

  return (
    lines.find((line) => {
      const cleaned = cleanLine(line);
      return cleaned.length >= 25 && cleaned.length <= 220 && !ignored.test(cleaned);
    }) ?? "Untitled Paper"
  );
}

function extractAuthors(lines: string[], title: string) {
  const titleIndex = lines.findIndex((line) => cleanLine(line) === cleanLine(title));
  const candidateLines = lines.slice(Math.max(titleIndex + 1, 0), Math.max(titleIndex + 6, 6)).map(cleanLine);
  const authorLine = candidateLines.find((line) => {
    return (
      line.length > 5 &&
      line.length < 260 &&
      /[,;]/.test(line) &&
      !/abstract|department|university|doi|received|accepted/i.test(line)
    );
  });

  if (!authorLine) {
    return [];
  }

  return authorLine
    .split(/,|;|\band\b/i)
    .map((author) => author.replace(/\d+|\*|†|‡/g, "").trim())
    .filter(Boolean)
    .slice(0, 20);
}

function extractAbstract(fullText: string) {
  const match = fullText.match(
    /(?:^|\n)\s*abstract\s*\n([\s\S]{200,4000}?)(?=\n\s*(keywords?|introduction|background)\s*\n)/i
  );

  if (match?.[1]) {
    return match[1].replace(/\s+/g, " ").trim();
  }

  return fullText.split(/\s+/).slice(0, 180).join(" ").trim();
}

export function extractMetadata(
  fullText: string,
  pageTexts: string[]
): Pick<
  ParsedPdfResult,
  "detectedTitle" | "detectedAuthors" | "detectedAbstract" | "detectedDoi" | "detectedYear"
> {
  const firstPages = pageTexts.slice(0, 2).join("\n") || fullText.slice(0, 5000);
  const lines = firstPages
    .split(/\r?\n/)
    .map(cleanLine)
    .filter(Boolean);

  const detectedTitle = extractTitle(lines);
  const detectedAuthors = extractAuthors(lines, detectedTitle);
  const detectedAbstract = extractAbstract(fullText);
  const detectedDoi = fullText.match(DOI_PATTERN)?.[0] ?? null;
  const detectedYearMatch = firstPages.match(YEAR_PATTERN) ?? fullText.match(YEAR_PATTERN);
  const detectedYear = detectedYearMatch ? Number(detectedYearMatch[0]) : null;

  return {
    detectedTitle,
    detectedAuthors,
    detectedAbstract,
    detectedDoi,
    detectedYear
  };
}
