import { calculateConfidenceLabel } from "@/src/lib/quality/calculateConfidenceLabel";
import type { ConfidenceLabel } from "@/src/lib/quality/calculateConfidenceLabel";

export type CitationCoverageInput = {
  claims: string[];
  citationCount: number;
  threshold?: number;
};

export type CitationCoverageResult = ConfidenceLabel & {
  totalClaims: number;
  citedClaims: number;
  coverage: number;
  threshold: number;
};

export function checkCitationCoverage({
  claims,
  citationCount,
  threshold = 0.7
}: CitationCoverageInput): CitationCoverageResult {
  const meaningfulClaims = claims.filter((claim) => claim.trim().length > 0);
  const totalClaims = meaningfulClaims.length;
  const citedClaims = Math.min(totalClaims, Math.max(0, citationCount));
  const coverage = totalClaims === 0 ? 0 : citedClaims / totalClaims;
  const label = calculateConfidenceLabel(coverage);

  if (coverage < threshold && label.level === "high") {
    return {
      ...calculateConfidenceLabel(threshold - 0.01),
      totalClaims,
      citedClaims,
      coverage,
      threshold
    };
  }

  return {
    ...label,
    totalClaims,
    citedClaims,
    coverage,
    threshold
  };
}
