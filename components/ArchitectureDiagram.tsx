import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

const columns = [
  {
    title: "Frontend",
    items: ["Next.js App Router", "Tailwind CSS", "shadcn/ui-style components"]
  },
  {
    title: "API Layer",
    items: ["PDF upload API", "Summarize API", "Entity / Figure / Chat APIs"]
  },
  {
    title: "AI + RAG",
    items: ["Prompt templates", "Embedding", "Chunk retrieval", "Citation grounding"]
  },
  {
    title: "Data",
    items: ["Supabase", "PostgreSQL", "pgvector", "Local fallback store"]
  }
];

export function ArchitectureDiagram() {
  return (
    <Card className="bg-white/85 p-5">
      <div className="grid gap-4 lg:grid-cols-4">
        {columns.map((column, index) => (
          <div key={column.title} className="relative rounded-3xl border bg-slate-50/80 p-5">
            <p className="text-sm font-semibold text-blue-700">{column.title}</p>
            <div className="mt-4 space-y-2">
              {column.items.map((item) => (
                <div key={item} className="rounded-2xl bg-white px-3 py-2 text-xs font-medium text-slate-600">
                  {item}
                </div>
              ))}
            </div>
            {index < columns.length - 1 ? (
              <ArrowRight className="absolute -right-5 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-slate-300 lg:block" />
            ) : null}
          </div>
        ))}
      </div>
    </Card>
  );
}
