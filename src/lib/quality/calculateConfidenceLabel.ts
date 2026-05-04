export type QualityLevel = "high" | "medium" | "low";

export type ConfidenceLabel = {
  level: QualityLevel;
  label: string;
  description: string;
  score: number;
};

export function calculateConfidenceLabel(score: number | null | undefined): ConfidenceLabel {
  const normalizedScore = Math.max(0, Math.min(1, score ?? 0));

  if (normalizedScore >= 0.8) {
    return {
      level: "high",
      label: "引用充分",
      description: "AI 输出有较充分的原文依据，但仍建议在关键结论处回看原文。",
      score: normalizedScore
    };
  }

  if (normalizedScore >= 0.5) {
    return {
      level: "medium",
      label: "部分内容缺少引用",
      description: "部分结论可能缺少直接证据，适合快速阅读，但关键判断需要复核。",
      score: normalizedScore
    };
  }

  return {
    level: "low",
    label: "证据不足",
    description: "当前输出依据不足，建议回到论文原文确认后再使用。",
    score: normalizedScore
  };
}

export function mergeQualityLevel(levels: QualityLevel[]): QualityLevel {
  if (levels.includes("low")) return "low";
  if (levels.includes("medium")) return "medium";
  return "high";
}
