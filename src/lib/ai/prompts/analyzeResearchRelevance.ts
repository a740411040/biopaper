import type { ChatMessageInput } from "@/src/lib/ai/client";
import type { BioEntity } from "@/src/types/entity";
import type { Paper, PaperSection, PaperSummary } from "@/src/types/paper";

export type AnalyzeResearchRelevancePromptInput = {
  paper: Paper;
  userResearchTopic: string;
  paperSummary: PaperSummary | null;
  bioEntities: BioEntity[];
  sections: PaperSection[];
};

function formatSummary(summary: PaperSummary | null) {
  if (!summary) {
    return "尚未生成结构化摘要。请主要基于论文 sections 和 bioEntities 分析。";
  }

  return [
    `background: ${summary.background}`,
    `objective: ${summary.objective}`,
    `materials: ${summary.materials}`,
    `methods: ${summary.methods}`,
    `results: ${summary.results}`,
    `conclusion: ${summary.conclusion}`,
    `innovation: ${summary.innovation}`,
    `limitations: ${summary.limitations}`,
    `keywords: ${summary.keywords.join(", ")}`
  ].join("\n");
}

function formatEntities(entities: BioEntity[]) {
  if (entities.length === 0) {
    return "尚未提取关键生物实体。";
  }

  return entities
    .slice(0, 40)
    .map((entity) => {
      return `${entity.name} (${entity.type}): ${entity.description} Evidence: ${entity.evidenceText} [${entity.sectionTitle}, p.${entity.pageNumber}]`;
    })
    .join("\n");
}

function formatSections(sections: PaperSection[]) {
  return sections
    .filter((section) => ["abstract", "introduction", "methods", "results", "discussion", "conclusion"].includes(section.sectionType))
    .sort((a, b) => a.order - b.order)
    .map((section) => {
      const content = section.content.length > 3500 ? `${section.content.slice(0, 3400)}\n[section truncated]` : section.content;

      return `## ${section.title}\nPage range: ${section.pageStart}-${section.pageEnd}\n${content}`;
    })
    .join("\n\n")
    .slice(0, 18000);
}

export function buildAnalyzeResearchRelevanceMessages(input: AnalyzeResearchRelevancePromptInput): ChatMessageInput[] {
  return [
    {
      role: "system",
      content:
        "你是生物学科研助手，擅长判断一篇论文与用户研究方向之间的具体关系。你必须基于论文内容分析，不要泛泛而谈，不要夸大相关性。输出必须是严格 JSON。"
    },
    {
      role: "user",
      content: `
请分析这篇论文与用户研究方向的关系。

用户研究方向：
${input.userResearchTopic}

任务要求：
1. 使用中文输出。
2. 必须基于论文内容，不要泛泛而谈。
3. 区分“论文中明确支持的信息”“可以借鉴的方法”“推断出的研究启发”。
4. 对推断内容必须标明“推测”。
5. 不要把相关性夸大。
6. 对用户研究方向中没有被论文覆盖的部分，要说明缺口。
7. 输出可操作的后续实验建议，适合复制到实验设计文档。
8. 保留关键英文术语，例如 gene、protein、metabolite、RAG、spatial transcriptomics。
9. citations 必须来自论文 sections、summary 或 bioEntities 中的原文证据。
10. 输出严格 JSON，不要 Markdown，不要解释 JSON 之外的内容。

JSON 格式：
{
  "relevanceSummary": "...",
  "usefulMethods": ["..."],
  "usefulGenes": ["..."],
  "usefulMetabolites": ["..."],
  "possibleHypotheses": ["..."],
  "followUpExperiments": ["..."],
  "cautionPoints": ["..."],
  "citations": [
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

论文 Abstract：
${input.paper.abstract || "原文未明确说明"}

结构化摘要：
${formatSummary(input.paperSummary)}

关键生物实体：
${formatEntities(input.bioEntities)}

论文关键章节：
${formatSections(input.sections)}
`.trim()
    }
  ];
}
