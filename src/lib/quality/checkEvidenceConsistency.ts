export type EvidenceCitationLike = {
  claim?: string;
  evidenceText?: string;
  text?: string;
  sectionTitle?: string;
  pageNumber?: number;
};

export type EvidenceConsistencyItem<TCitation extends EvidenceCitationLike = EvidenceCitationLike> = {
  citation: TCitation;
  suspicious: boolean;
  reason: string;
};

export type EvidenceConsistencyResult<TCitation extends EvidenceCitationLike = EvidenceCitationLike> = {
  total: number;
  suspiciousCount: number;
  validCount: number;
  items: EvidenceConsistencyItem<TCitation>[];
};

function normalize(value: string) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function getEvidenceText(citation: EvidenceCitationLike) {
  return citation.evidenceText ?? citation.text ?? "";
}

export function checkEvidenceConsistency<TCitation extends EvidenceCitationLike>(
  citations: TCitation[],
  sourceTexts: string[]
): EvidenceConsistencyResult<TCitation> {
  const normalizedSources = normalize(sourceTexts.filter(Boolean).join("\n"));
  const items = citations.map((citation) => {
    const evidenceText = getEvidenceText(citation);
    const normalizedEvidence = normalize(evidenceText);

    if (!normalizedEvidence) {
      return {
        citation,
        suspicious: true,
        reason: "缺少 evidenceText，无法核对来源。"
      };
    }

    const shortEvidence = normalizedEvidence.length < 24;

    if (shortEvidence) {
      return {
        citation,
        suspicious: true,
        reason: "evidenceText 过短，建议回到原文确认上下文。"
      };
    }

    if (!normalizedSources.includes(normalizedEvidence)) {
      return {
        citation,
        suspicious: true,
        reason: "未在论文原文或 chunk 中匹配到该 evidenceText。"
      };
    }

    return {
      citation,
      suspicious: false,
      reason: "evidenceText 可在论文原文或 chunk 中匹配。"
    };
  });
  const suspiciousCount = items.filter((item) => item.suspicious).length;

  return {
    total: items.length,
    suspiciousCount,
    validCount: items.length - suspiciousCount,
    items
  };
}
