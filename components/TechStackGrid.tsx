import { Bot, Braces, Cloud, Database, FileJson, Layers3, Palette, Search } from "lucide-react";
import { Card } from "@/components/ui/card";

const stacks = [
  { name: "Next.js App Router", tag: "Frontend", icon: Layers3 },
  { name: "TypeScript", tag: "Type Safety", icon: Braces },
  { name: "Tailwind CSS", tag: "UI System", icon: Palette },
  { name: "Supabase", tag: "Persistence", icon: Cloud },
  { name: "PostgreSQL + pgvector", tag: "Vector DB", icon: Database },
  { name: "PDF Parse", tag: "Document AI", icon: FileJson },
  { name: "OpenAI-compatible API", tag: "LLM", icon: Bot },
  { name: "RAG + Citation", tag: "Retrieval", icon: Search }
];

export function TechStackGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {stacks.map((stack) => (
        <Card key={stack.name} className="bg-white/85 p-4 transition-transform hover:-translate-y-1 hover:shadow-sm">
          <stack.icon className="mb-4 h-5 w-5 text-blue-700" />
          <p className="text-sm font-semibold">{stack.name}</p>
          <p className="mt-1 text-xs text-muted-foreground">{stack.tag}</p>
        </Card>
      ))}
    </div>
  );
}
