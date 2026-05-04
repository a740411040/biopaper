"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Quote } from "lucide-react";
import type { RagCitation } from "@/src/types/chat";
import { Badge } from "@/components/ui/badge";

type RagCitationBlockProps = {
  citation: RagCitation;
};

export function RagCitationBlock({ citation }: RagCitationBlockProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="rounded-2xl border-l-4 border-primary bg-muted/50 p-4">
      <button
        type="button"
        onClick={() => setExpanded((value) => !value)}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">{citation.id}</Badge>
          <Badge variant="outline">p. {citation.pageNumber}</Badge>
          <Badge variant="secondary">{citation.sectionTitle}</Badge>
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
}
