export type BioEntityType =
  | "gene"
  | "protein"
  | "metabolite"
  | "species"
  | "tissue"
  | "treatment"
  | "pathway"
  | "method"
  | "phenotype"
  | "other";

export type BioEntity = {
  id: string;
  paperId: string;
  name: string;
  type: BioEntityType;
  normalizedName: string;
  description: string;
  evidenceText: string;
  sectionTitle: string;
  pageNumber: number;
  confidence: number;
  createdAt?: string;
  updatedAt?: string;
};

export const bioEntityTypes: BioEntityType[] = [
  "gene",
  "protein",
  "metabolite",
  "species",
  "tissue",
  "treatment",
  "pathway",
  "method",
  "phenotype",
  "other"
];

export const bioEntityTypeLabels: Record<BioEntityType, string> = {
  gene: "基因",
  protein: "蛋白",
  metabolite: "代谢物",
  species: "物种",
  tissue: "组织/器官",
  treatment: "处理条件",
  pathway: "通路",
  method: "实验方法",
  phenotype: "表型",
  other: "其他"
};
