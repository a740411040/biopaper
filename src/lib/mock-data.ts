import type { ChatMessage } from "@/src/types/chat";
import type { BioEntity } from "@/src/types/entity";
import type { PaperAnalysisBundle } from "@/src/types/api";
import type {
  Citation,
  FigureCaption,
  FigureInsight,
  Paper,
  PaperChunk,
  PaperSection,
  PaperSummary,
  ResearchRelevance
} from "@/src/types/paper";

const paperId = "paper_mock_immune_metastasis";

export const mockPaper: Paper = {
  id: paperId,
  title: "Single-cell atlas reveals macrophage-driven immune remodeling in tumor metastasis",
  authors: ["Y. Liu", "M. Chen", "A. Rodriguez", "S. Patel"],
  journal: "Nature Biomedical Research",
  year: 2025,
  doi: "10.1038/mock-biopaper-2025-001",
  abstract:
    "This study integrates single-cell RNA sequencing, spatial transcriptomics and in vivo perturbation assays to characterize macrophage-driven immune remodeling during tumor metastasis.",
  uploadedAt: "2026-05-04T00:48:00.000Z",
  status: "completed",
  fileName: "macrophage_metastasis_single_cell_atlas.pdf",
  fileUrl: "/demo/macrophage_metastasis_single_cell_atlas.pdf",
  pageCount: 14,
  createdAt: "2026-05-04T00:48:00.000Z",
  updatedAt: "2026-05-04T00:52:00.000Z"
};

export const mockPaperSections: PaperSection[] = [
  {
    id: "section_abstract",
    paperId,
    sectionType: "abstract",
    title: "Abstract",
    content:
      "The paper describes immune remodeling in metastatic lesions and highlights a macrophage state associated with chemokine signaling and invasive tumor phenotypes.",
    pageStart: 1,
    pageEnd: 1,
    order: 1
  },
  {
    id: "section_introduction",
    paperId,
    sectionType: "introduction",
    title: "Introduction",
    content:
      "The authors frame metastasis as a dynamic ecosystem process involving tumor cells, immune cells and stromal signals rather than a tumor-cell-only event.",
    pageStart: 2,
    pageEnd: 3,
    order: 2
  },
  {
    id: "section_methods",
    paperId,
    sectionType: "methods",
    title: "Methods",
    content:
      "The study combines scRNA-seq, spatial transcriptomics, flow cytometry and mouse perturbation experiments to connect cell-state discovery with functional validation.",
    pageStart: 4,
    pageEnd: 5,
    order: 3
  },
  {
    id: "section_results",
    paperId,
    sectionType: "results",
    title: "Results",
    content:
      "A tumor-associated macrophage cluster is enriched in metastatic lesions and shows elevated chemokine signaling, reduced antigen presentation and proximity to invasive tumor regions.",
    pageStart: 6,
    pageEnd: 10,
    order: 4
  },
  {
    id: "section_discussion",
    paperId,
    sectionType: "discussion",
    title: "Discussion",
    content:
      "The authors propose macrophage-derived chemokine programs as candidate drivers of immune suppression and metastatic niche formation.",
    pageStart: 11,
    pageEnd: 12,
    order: 5
  }
];

export const mockPaperChunks: PaperChunk[] = [
  {
    id: "chunk_intro_001",
    paperId,
    sectionId: "section_introduction",
    sectionTitle: "Introduction",
    chunkIndex: 1,
    content: "Metastatic progression is shaped by dynamic interactions within the immune microenvironment.",
    pageNumber: 2,
    tokenCount: 15,
    embedding: [0.012, -0.031, 0.44, 0.128]
  },
  {
    id: "chunk_methods_001",
    paperId,
    sectionId: "section_methods",
    sectionTitle: "Methods",
    chunkIndex: 2,
    content: "We integrated scRNA-seq, spatial transcriptomics and in vivo perturbation assays.",
    pageNumber: 4,
    tokenCount: 16,
    embedding: [0.09, 0.114, -0.056, 0.22]
  },
  {
    id: "chunk_results_001",
    paperId,
    sectionId: "section_results",
    sectionTitle: "Results",
    chunkIndex: 3,
    content: "Macrophage-derived chemokine programs were associated with invasive tumor states.",
    pageNumber: 5,
    tokenCount: 13,
    embedding: [0.233, -0.18, 0.071, 0.349]
  }
];

export const mockCitations: Citation[] = [
  {
    id: "citation_001",
    paperId,
    chunkId: "chunk_intro_001",
    pageNumber: 2,
    text: "Metastatic progression is shaped by dynamic interactions within the immune microenvironment.",
    sectionTitle: "Introduction"
  },
  {
    id: "citation_002",
    paperId,
    chunkId: "chunk_methods_001",
    pageNumber: 4,
    text: "We integrated scRNA-seq, spatial transcriptomics and in vivo perturbation assays.",
    sectionTitle: "Methods"
  },
  {
    id: "citation_003",
    paperId,
    chunkId: "chunk_results_001",
    pageNumber: 5,
    text: "Macrophage-derived chemokine programs were associated with invasive tumor states.",
    sectionTitle: "Results"
  }
];

export const mockPaperSummary: PaperSummary = {
  id: "summary_001",
  paperId,
  background: "肿瘤转移受到癌细胞、免疫细胞和局部组织信号共同影响，免疫微环境重塑是理解转移机制的重要切入点。",
  objective: "作者希望识别转移灶中与肿瘤侵袭和免疫抑制相关的 macrophage 状态，并验证其潜在功能作用。",
  materials: "研究材料包括原发灶和转移灶样本、小鼠转移模型、分选免疫细胞以及空间转录组切片。",
  methods: "研究使用 scRNA-seq、spatial transcriptomics、flow cytometry 和 in vivo perturbation assays 建立从细胞状态发现到功能验证的证据链。",
  results: "结果显示一个 TAM-like macrophage cluster 在转移灶中富集，并与 CXCL signaling、抗原呈递降低和侵袭性肿瘤状态相关。",
  conclusion: "论文认为 macrophage-derived chemokine programs 可能参与转移微环境形成，是值得进一步验证的治疗切入点。",
  innovation: "创新点在于把单细胞图谱、空间定位和动物扰动实验结合起来，而不只是描述细胞比例变化。",
  limitations: "样本规模有限，部分机制仍以相关性证据为主，不同癌种之间的可迁移性仍需进一步验证。",
  keywords: ["single-cell RNA-seq", "macrophage", "metastasis", "CXCL signaling", "tumor microenvironment"],
  citationHints: [
    {
      claim: "转移进展受到免疫微环境动态互作影响。",
      evidenceText: mockCitations[0].text,
      sectionTitle: mockCitations[0].sectionTitle,
      pageNumber: mockCitations[0].pageNumber
    },
    {
      claim: "作者整合了单细胞、空间转录组和体内扰动实验。",
      evidenceText: mockCitations[1].text,
      sectionTitle: mockCitations[1].sectionTitle,
      pageNumber: mockCitations[1].pageNumber
    }
  ],
  generatedAt: "2026-05-04T00:52:00.000Z"
};

export const mockBioEntities: BioEntity[] = [
  {
    id: "entity_001",
    paperId,
    name: "CXCL9",
    type: "gene",
    normalizedName: "CXCL9",
    description: "趋化因子编码基因，可能参与免疫细胞募集和肿瘤微环境调节。",
    evidenceText: "CXCL9 expression was elevated in the macrophage-enriched metastatic niche.",
    sectionTitle: "Results",
    pageNumber: 7,
    confidence: 0.92
  },
  {
    id: "entity_002",
    paperId,
    name: "CXCL10",
    type: "gene",
    normalizedName: "CXCL10",
    description: "与 inflammatory chemokine signaling 相关的基因。",
    evidenceText: "CXCL10 was co-expressed with macrophage chemokine programs.",
    sectionTitle: "Results",
    pageNumber: 7,
    confidence: 0.9
  },
  {
    id: "entity_003",
    paperId,
    name: "PD-1",
    type: "protein",
    normalizedName: "PDCD1",
    description: "免疫检查点蛋白，与 T cell exhaustion 和免疫治疗响应相关。",
    evidenceText: "T cell states showed increased PD-1-associated exhaustion signatures.",
    sectionTitle: "Results",
    pageNumber: 8,
    confidence: 0.86
  },
  {
    id: "entity_004",
    paperId,
    name: "TGF-beta pathway",
    type: "pathway",
    normalizedName: "TGF-beta signaling pathway",
    description: "与免疫抑制、基质重塑和肿瘤进展研究相关的信号通路。",
    evidenceText: "TGF-beta pathway activity was enriched in stromal and suppressive immune regions.",
    sectionTitle: "Results",
    pageNumber: 9,
    confidence: 0.81
  },
  {
    id: "entity_005",
    paperId,
    name: "Mus musculus",
    type: "species",
    normalizedName: "Mus musculus",
    description: "小鼠模型，用于体内扰动实验和转移灶验证。",
    evidenceText: "Mouse metastasis models were used for in vivo perturbation assays.",
    sectionTitle: "Methods",
    pageNumber: 4,
    confidence: 0.95
  },
  {
    id: "entity_006",
    paperId,
    name: "lung tissue",
    type: "tissue",
    normalizedName: "lung",
    description: "转移灶分析涉及的组织环境之一。",
    evidenceText: "Metastatic lesions were collected from lung tissues.",
    sectionTitle: "Methods",
    pageNumber: 4,
    confidence: 0.78
  },
  {
    id: "entity_007",
    paperId,
    name: "CSF1R blockade",
    type: "treatment",
    normalizedName: "CSF1R blockade",
    description: "用于扰动 macrophage 相关状态的处理条件。",
    evidenceText: "CSF1R blockade reduced macrophage accumulation in metastatic lesions.",
    sectionTitle: "Results",
    pageNumber: 10,
    confidence: 0.84
  },
  {
    id: "entity_008",
    paperId,
    name: "scRNA-seq",
    type: "method",
    normalizedName: "single-cell RNA sequencing",
    description: "用于识别细胞亚群和转录状态的核心实验方法。",
    evidenceText: "We integrated scRNA-seq with spatial transcriptomics.",
    sectionTitle: "Methods",
    pageNumber: 4,
    confidence: 0.98
  },
  {
    id: "entity_009",
    paperId,
    name: "invasive phenotype",
    type: "phenotype",
    normalizedName: "tumor invasion",
    description: "与肿瘤细胞迁移和侵袭能力相关的表型。",
    evidenceText: "Chemokine programs were associated with invasive tumor states.",
    sectionTitle: "Results",
    pageNumber: 5,
    confidence: 0.89
  },
  {
    id: "entity_010",
    paperId,
    name: "lactate",
    type: "metabolite",
    normalizedName: "lactate",
    description: "可能参与免疫抑制代谢环境的代谢物，原文中作为相关背景出现。",
    evidenceText: "Metabolic features such as lactate accumulation may contribute to suppressive niches.",
    sectionTitle: "Discussion",
    pageNumber: 11,
    confidence: 0.67
  }
];

export const mockFigureInsights: FigureInsight[] = [
  {
    id: "figure_001",
    paperId,
    figureLabel: "Figure 1",
    caption: "Overview of sample collection and single-cell profiling workflow.",
    interpretation: "图 1 主要说明样本来源、测序流程和分析框架，是理解后续证据链的入口。",
    relatedResults: "支持作者将原发灶和转移灶进行并列比较。",
    pageNumber: 3,
    confidence: 0.88
  },
  {
    id: "figure_002",
    paperId,
    figureLabel: "Figure 2",
    caption: "Immune cell composition across primary and metastatic lesions.",
    interpretation: "图 2 展示免疫细胞组成差异，突出转移灶中 macrophage cluster 的比例升高。",
    relatedResults: "对应结果部分关于 TAM-like cluster 富集的结论。",
    pageNumber: 6,
    confidence: 0.91
  },
  {
    id: "figure_003",
    paperId,
    figureLabel: "Figure 4",
    caption: "Spatial mapping localizes macrophage programs near invasive tumor regions.",
    interpretation: "图 4 用空间定位增强机制可信度，说明相关巨噬细胞状态靠近侵袭性肿瘤区域。",
    relatedResults: "支持 macrophage-derived chemokine programs 与 invasive tumor states 的空间关联。",
    pageNumber: 9,
    confidence: 0.9
  }
];

export const mockFigureCaptions: FigureCaption[] = [
  {
    label: "Figure 1",
    caption: "Overview of sample collection and single-cell profiling workflow.",
    pageNumber: 3,
    nearbyText: "Samples from primary and metastatic lesions were collected for single-cell profiling.",
    type: "figure"
  },
  {
    label: "Figure 2",
    caption: "Immune cell composition across primary and metastatic lesions.",
    pageNumber: 6,
    nearbyText: "Macrophage clusters were enriched in metastatic lesions compared with primary tumors.",
    type: "figure"
  },
  {
    label: "Figure 4",
    caption: "Spatial mapping localizes macrophage programs near invasive tumor regions.",
    pageNumber: 9,
    nearbyText: "Spatial transcriptomics showed macrophage programs near invasive tumor regions.",
    type: "figure"
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: "chat_001",
    paperId,
    role: "user",
    content: "这篇论文最重要的创新点是什么？",
    citations: [],
    createdAt: "2026-05-04T01:00:00.000Z"
  },
  {
    id: "chat_002",
    paperId,
    role: "assistant",
    content:
      "最重要的创新点是作者把单细胞图谱、空间定位和动物扰动实验串成证据链，用于说明特定 macrophage 状态可能参与转移微环境重塑。",
    citations: [mockCitations[1], mockCitations[2]],
    createdAt: "2026-05-04T01:00:06.000Z"
  },
  {
    id: "chat_003",
    paperId,
    role: "assistant",
    content:
      "从原文证据看，核心机制更偏向 macrophage-derived chemokine programs 与 invasive tumor states 的关联，因果关系仍需要更多扰动实验验证。",
    citations: [mockCitations[2]],
    createdAt: "2026-05-04T01:01:10.000Z"
  }
];

export const mockResearchRelevance: ResearchRelevance = {
  id: "relevance_001",
  paperId,
  userResearchTopic: "肿瘤免疫微环境与转移机制",
  relevanceSummary: "该论文适合用于构建转移灶免疫微环境假设，尤其适合关注 macrophage 状态、趋化因子信号和空间邻近关系的研究。",
  usefulMethods: ["scRNA-seq", "spatial transcriptomics", "flow cytometry", "in vivo perturbation assays"],
  usefulGenes: ["CXCL9", "CXCL10", "PDCD1"],
  usefulMetabolites: ["lactate"],
  citations: [
    {
      claim: "作者整合了 scRNA-seq、spatial transcriptomics 和 in vivo perturbation assays。",
      evidenceText: mockCitations[1].text,
      sectionTitle: mockCitations[1].sectionTitle,
      pageNumber: mockCitations[1].pageNumber
    },
    {
      claim: "Macrophage-derived chemokine programs 与 invasive tumor states 相关。",
      evidenceText: mockCitations[2].text,
      sectionTitle: mockCitations[2].sectionTitle,
      pageNumber: mockCitations[2].pageNumber
    }
  ],
  possibleHypotheses: [
    "CXCL signaling 可能增强转移灶中肿瘤细胞侵袭状态。",
    "特定 TAM 状态可能通过降低抗原呈递促进免疫逃逸。",
    "空间上靠近侵袭区域的 macrophage cluster 可能具有更强功能贡献。"
  ],
  followUpExperiments: [
    "使用 CSF1R blockade 或 macrophage depletion 验证细胞群功能。",
    "对 CXCL9/CXCL10 进行 knockdown 或 neutralization 实验。",
    "结合 spatial proteomics 验证蛋白水平空间共定位。"
  ],
  cautionPoints: [
    "单细胞相关性不能直接证明因果关系。",
    "不同癌种和不同转移器官中的机制可能不完全一致。",
    "部分实体置信度较低，应回到原文和补充材料核查。"
  ]
};

export const mockPaperAnalysis: PaperAnalysisBundle = {
  paper: mockPaper,
  sections: mockPaperSections,
  chunks: mockPaperChunks,
  summary: mockPaperSummary,
  entities: mockBioEntities,
  captions: mockFigureCaptions,
  figureInsights: mockFigureInsights,
  chatMessages: mockChatMessages,
  researchRelevance: mockResearchRelevance
};
