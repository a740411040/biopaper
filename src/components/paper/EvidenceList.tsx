"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Quote } from "lucide-react";
import type { CitationHint } from "@/src/types/paper";
import { Badge } from "@/components/ui/badge";

type EvidenceListProps = {
  citations: CitationHint[];
};

export function EvidenceList({ citations }: EvidenceListProps) {
  const [expandedClaims, setExpandedClaims] = useState<Set<string>>(new Set());

  const toggle = (claim: string) => {
    setExpandedClaims((current) => {
      const next = new Set(current);
      if (next.has(claim)) {
        next.delete(claim);
      } else {
        next.add(claim);
      }
      return next;
    });
  };

  return (
    <section className="rounded-3xl border bg-white/85 p-5">
      <h3 className="text-lg font-semibold">引用依据</h3>
      {citations.length > 0 ? (
        <div className="mt-4 space-y-3">
          {citations.map((citation) => {
            const expanded = expandedClaims.has(citation.claim);

            return (
              <div key={`${citation.claim}-${citation.pageNumber}`} className="rounded-2xl border-l-4 border-primary bg-muted/50 p-4">
                <button
                  type="button"
                  onClick={() => toggle(citation.claim)}
                  className="flex w-full items-center justify-between gap-3 text-left"
                >
                  <div>
                    <p className="text-sm font-semibold">{citation.claim}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <Badge variant="outline">{citation.sectionTitle}</Badge>
                      <Badge variant="outline">p. {citation.pageNumber}</Badge>
                    </div>
                  </div>
                  {expanded ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>

                {expanded ? (
                  <div className="mt-3 flex gap-3 text-sm leading-7 text-muted-foreground">
                    <Quote className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    <p>{citation.evidenceText}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-3 text-sm text-muted-foreground">暂无引用依据。</p>
      )}
    </section>
  );
}
