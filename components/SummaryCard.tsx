import type { Citation } from "@/src/types/paper";
import { CitationBlock } from "@/components/CitationBlock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type SummaryCardProps = {
  title: string;
  content: string;
  citation?: Citation;
  highlight?: boolean;
};

export function SummaryCard({ title, content, citation, highlight = false }: SummaryCardProps) {
  return (
    <Card className={cn("bg-white/85", highlight && "border-primary/35 bg-secondary/50 shadow-soft")}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-8 text-muted-foreground">{content}</p>
        {citation ? (
          <div className="mt-5">
            <CitationBlock citation={citation} />
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
