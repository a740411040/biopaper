import { Quote } from "lucide-react";
import type { Citation } from "@/src/types/paper";
import { Badge } from "@/components/ui/badge";

type CitationBlockProps = {
  citation: Citation;
};

export function CitationBlock({ citation }: CitationBlockProps) {
  return (
    <div className="rounded-2xl border-l-4 border-primary bg-muted/50 p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge variant="outline">p. {citation.pageNumber}</Badge>
        <Badge variant="outline">{citation.sectionTitle}</Badge>
        <Badge variant="accent">chunk {citation.chunkId}</Badge>
      </div>
      <div className="flex gap-3 text-sm leading-7 text-muted-foreground">
        <Quote className="mt-1 h-4 w-4 shrink-0 text-primary" />
        <p>{citation.text}</p>
      </div>
    </div>
  );
}
