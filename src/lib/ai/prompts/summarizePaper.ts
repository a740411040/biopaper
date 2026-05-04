import type { ChatMessageInput } from "@/src/lib/ai/client";
import type { Paper, PaperSection } from "@/src/types/paper";

export type SummarizePaperPromptInput = {
  paper: Paper;
  abstract: string;
  sections: PaperSection[];
  fullText?: string;
  selectedText?: string;
};

const PREFERRED_SECTION_TYPES = ["abstract", "introduction", "methods", "results", "discussion", "conclusion"];
const MAX_SECTION_CHARS = 4500;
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

export function buildSummarySourceText(input: SummarizePaperPromptInput) {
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

export function buildSummarizePaperMessages(input: SummarizePaperPromptInput): ChatMessageInput[] {
  const sourceText = buildSummarySourceText(input);

  return [
    {
      role: "system",
      content:
        "你是 BioPaper AI 的生命科学论文阅读助手。你必须基于论文原文生成中文结构化摘要。不要编造；不确定就写“原文未明确说明”；事实、推断和建议要区分；关键结论必须尽量给出 evidenceText。只输出严格 JSON。"
    },
    {
      role: "user",
      content: `
请基于下面论文信息生成中文结构化摘要。

质量控制要求：
1. 不要编造论文中没有的信息。
2. 如果原文信息不足，明确写“原文未明确说明”。
3. 区分事实、推断和建议；推断内容必须标注“推断”。
4. 每个重要结论都尽量在 citationHints 中给出 evidenceText。
5. evidenceText 必须是原文片段，不要自行改写。
6. 保留 gene、protein、metabolite、species、method 等英文原名。
7. 不要过度简化实验方法，methods 需要说明实验设计、材料、模型、关键技术或分析流程。
8. 输出严格 JSON，不要 Markdown，不要解释。

JSON 格式：
{
  "background": "...",
  "objective": "...",
  "materials": "...",
  "methods": "...",
  "results": "...",
  "conclusion": "...",
  "innovation": "...",
  "limitations": "...",
  "keywords": ["...", "..."],
  "citationHints": [
    {
      "claim": "...",
      "evidenceText": "...",
      "sectionTitle": "...",
      "pageNumber": 1
    }
  ]
}

论文标题：
${input.paper.title}

作者：
${input.paper.authors.join(", ") || "原文未明确说明"}

摘要：
${input.abstract || "原文未明确说明"}

论文正文片段：
${sourceText}
`.trim()
    }
  ];
}
