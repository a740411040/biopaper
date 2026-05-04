import { Calendar, FileText, FlaskConical, Users } from "lucide-react";
import type { Paper } from "@/src/types/paper";
import { paperStatusLabels } from "@/src/types/paper";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

type PaperHeaderProps = {
  paper: Paper;
};

export function PaperHeader({ paper }: PaperHeaderProps) {
  return (
    <Card className="sticky top-20 z-30 mb-6 overflow-hidden bg-white/95 shadow-soft backdrop-blur">
      <div className="grid gap-6 p-5 lg:grid-cols-[1fr_auto] lg:p-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Badge variant="accent">{paperStatusLabels[paper.status]}</Badge>
            <Badge variant="outline">{paper.year}</Badge>
            {paper.doi ? <Badge variant="outline">DOI: {paper.doi}</Badge> : null}
          </div>
          <h1 className="line-clamp-2 font-serif text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
            {paper.title}
          </h1>
          <p className="mt-3 line-clamp-2 max-w-4xl text-sm leading-7 text-muted-foreground">
            {paper.abstract}
          </p>
        </div>

        <div className="grid gap-2 text-sm text-muted-foreground sm:grid-cols-2 lg:w-80 lg:grid-cols-1">
          <div className="flex items-center gap-3 rounded-2xl bg-muted/50 p-3">
            <Users className="h-4 w-4 shrink-0 text-primary" />
            <span className="line-clamp-1">{paper.authors.join(", ") || "作者待识别"}</span>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-muted/50 p-3">
            <FlaskConical className="h-4 w-4 shrink-0 text-primary" />
            <span className="line-clamp-1">{paper.journal}</span>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-muted/50 p-3">
            <Calendar className="h-4 w-4 shrink-0 text-primary" />
            {paper.year}
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-muted/50 p-3">
            <FileText className="h-4 w-4 shrink-0 text-primary" />
            <span className="line-clamp-1">{paper.pageCount} 页 · {paper.fileName}</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
