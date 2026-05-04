import type { ChatMessageInput } from "@/src/lib/ai/client";
import type { Paper, PaperSection } from "@/src/types/paper";

export type ExtractBioEntitiesPromptInput = {
  paper: Paper;
  abstract: string;
  sections: PaperSection[];
  fullText?: string;
  selectedText?: string;
};

const PREFERRED_SECTION_TYPES = ["abstract", "introduction", "methods", "results", "discussion", "conclusion"];
const MAX_SECTION_CHARS = 4200;
const MAX_TOTAL_CHARS = 22000;

function truncateAtBoundary(text: string, maxChars: number) {
  if (text.length <= maxChars) return text.trim();

  const slice = text.slice(0, maxChars);
  const boundary = Math.max(slice.lastIndexOf("\n\n"), slice.lastIndexOf(". "), slice.lastIndexOf("; "));

  if (boundary > maxChars * 0.55) {
    return `${slice.slice(0, boundary + 1).trim()}\n[text truncated]`;
  }

  return `${slice.trim()}\n[text truncated]`;
}

export function buildEntitySourceText(input: ExtractBioEntitiesPromptInput) {
  if (input.selectedText?.trim()) {
    return truncateAtBoundary(input.selectedText, MAX_TOTAL_CHARS);
  }

  const preferredSections = input.sections
    .filter((section) => PREFERRED_SECTION_TYPES.includes(section.sectionType))
    .sort((a, b) => a.order - b.order);
  const usableSections = preferredSections.length > 0 ? preferredSections : input.sections;
  const sectionText = usableSections
    .map((section) => {
      return [
        `## ${section.title}`,
        `Page range: ${section.pageStart}-${section.pageEnd}`,
        truncateAtBoundary(section.content, MAX_SECTION_CHARS)
      ].join("\n");
    })
    .join("\n\n");

  if (sectionText.trim()) {
    return truncateAtBoundary(sectionText, MAX_TOTAL_CHARS);
  }

  return truncateAtBoundary(input.fullText ?? input.abstract, MAX_TOTAL_CHARS);
}

export function buildExtractBioEntitiesMessages(input: ExtractBioEntitiesPromptInput): ChatMessageInput[] {
  const sourceText = buildEntitySourceText(input);

  return [
    {
      role: "system",
      content:
        "你是 BioPaper AI 的生命科学实体抽取助手。你只能抽取原文中出现且与研究问题、实验设计、结果或结论相关的实体。不要编造；不确定必须说明；每个实体必须有原文 evidenceText；输出严格 JSON 数组。"
    },
    {
      role: "user",
      content: `
请从论文文本中提取关键生物实体。

允许类型：
gene, protein, metabolite, species, tissue, treatment, pathway, method, phenotype, other

质量控制要求：
1. name 保留原文名称。
2. description 用中文解释。
3. 不要把普通英文单词误认为 gene 或 protein。
4. gene 和 protein 不确定时，在 description 中说明“原文未明确说明是 gene 还是 protein”。
5. metabolite 保留英文原名；species 保留拉丁名。
6. 每个实体必须有 evidenceText，且 evidenceText 必须来自原文。
7. 不要编造原文没有出现的实体。
8. confidence 用 0 到 1 表示，证据弱或类型不确定时降低 confidence。
9. 最多返回 30 个最重要实体。
10. 输出严格 JSON 数组，不要 Markdown。

对象格式：
{
  "name": "...",
  "type": "gene",
  "normalizedName": "...",
  "description": "...",
  "evidenceText": "...",
  "sectionTitle": "...",
  "pageNumber": 1,
  "confidence": 0.8
}

论文标题：
${input.paper.title}

摘要：
${input.abstract || "原文未明确说明"}

论文正文片段：
${sourceText}
`.trim()
    }
  ];
}
