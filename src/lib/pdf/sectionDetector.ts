import type { DetectedPdfSection, PaperSectionType } from "@/src/types/paper";

type SectionPattern = {
  type: PaperSectionType;
  title: string;
  patterns: RegExp[];
};

const SECTION_PATTERNS: SectionPattern[] = [
  { type: "abstract", title: "Abstract", patterns: [/^abstract$/i, /^summary$/i] },
  { type: "introduction", title: "Introduction", patterns: [/^introduction$/i, /^background$/i] },
  {
    type: "methods",
    title: "Materials and Methods",
    patterns: [/^materials?\s+and\s+methods$/i, /^methods$/i, /^experimental\s+procedures$/i]
  },
  { type: "results", title: "Results", patterns: [/^results$/i, /^findings$/i] },
  { type: "discussion", title: "Discussion", patterns: [/^discussion$/i, /^discussion\s+and\s+conclusion$/i] },
  { type: "conclusion", title: "Conclusion", patterns: [/^conclusions?$/i, /^concluding\s+remarks$/i] },
  { type: "references", title: "References", patterns: [/^references$/i, /^bibliography$/i, /^literature\s+cited$/i] }
];

function normalizeHeading(line: string) {
  return line
    .replace(/^\d+(\.\d+)*\.?\s+/, "")
    .replace(/[:.]+$/, "")
    .trim();
}

function detectHeading(line: string) {
  const heading = normalizeHeading(line);

  if (heading.length > 80) {
    return null;
  }

  return SECTION_PATTERNS.find((section) =>
    section.patterns.some((pattern) => pattern.test(heading))
  );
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

export function detectSections(fullText: string, pageTexts: string[]): DetectedPdfSection[] {
  const lines = fullText.split(/\r?\n/);
  const headings: Array<{
    type: PaperSectionType;
    title: string;
    lineIndex: number;
    offset: number;
  }> = [];

  let offset = 0;

  lines.forEach((line, lineIndex) => {
    const detected = detectHeading(line);

    if (detected) {
      headings.push({
        type: detected.type,
        title: detected.title,
        lineIndex,
        offset
      });
    }

    offset += line.length + 1;
  });

  if (headings.length === 0) {
    return [
      {
        sectionType: "other",
        title: "Full Text",
        content: fullText,
        pageStart: 1,
        pageEnd: Math.max(pageTexts.length, 1),
        order: 1
      }
    ];
  }

  return headings.map((heading, index) => {
    const nextHeading = headings[index + 1];
    const contentLines = lines.slice(heading.lineIndex + 1, nextHeading?.lineIndex);
    const pageStart = estimatePageForOffset(pageTexts, heading.offset);
    const pageEnd = nextHeading
      ? estimatePageForOffset(pageTexts, Math.max(nextHeading.offset - 1, heading.offset))
      : Math.max(pageTexts.length, pageStart);

    return {
      sectionType: heading.type,
      title: heading.title,
      content: contentLines.join("\n").trim(),
      pageStart,
      pageEnd,
      order: index + 1
    };
  });
}
