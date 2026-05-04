import { BrainCircuit, Database, FlaskConical, ShieldCheck, Users } from "lucide-react";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { RoadmapTimeline } from "@/components/RoadmapTimeline";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const designNotes = [
  {
    title: "产品定位",
    icon: FlaskConical,
    text: "BioPaper AI 不是通用 PDF 聊天工具，而是面向生命科学论文阅读场景的 Citation-first AI 阅读助手。"
  },
  {
    title: "目标用户",
    icon: Users,
    text: "面向生物学、医学、药学、生信等方向的学生、研究者和科研产品经理，帮助快速判断论文价值。"
  },
  {
    title: "AI 质量控制",
    icon: ShieldCheck,
    text: "内置 Citation Coverage、Evidence Consistency 和 Confidence Label，让 AI 输出从“看起来合理”变成“可以回溯核查”。"
  },
  {
    title: "技术架构",
    icon: BrainCircuit,
    text: "采用 PDF parsing、section detection、chunking、embedding、pgvector retrieval 和 LLM JSON 输出的 RAG 架构。"
  }
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <section className="mb-10 max-w-4xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary">About BioPaper AI</p>
        <h1 className="font-serif text-4xl font-semibold tracking-tight md:text-5xl">
          一个从产品思维、AI 架构到前端体验都完整闭环的科研阅读项目。
        </h1>
        <p className="mt-5 text-lg leading-8 text-muted-foreground">
          这个项目展示的不只是“调用大模型”，而是如何围绕真实科研阅读痛点，设计文档解析、RAG、证据追溯、质量控制、数据持久化和可展示 UI。
        </p>
      </section>

      <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {designNotes.map((section) => (
          <Card key={section.title} className="bg-white/85">
            <CardHeader>
              <section.icon className="mb-3 h-7 w-7 text-primary" />
              <CardTitle>{section.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm leading-7 text-muted-foreground">{section.text}</CardContent>
          </Card>
        ))}
      </section>

      <section className="mt-12">
        <div className="mb-6 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-blue-700">Architecture</p>
          <h2 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl">项目架构图</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            从前端页面到 API、AI/RAG 层和 Supabase 数据层，保持模块拆分清晰，便于初学者逐步实现和替换。
          </p>
        </div>
        <ArchitectureDiagram />
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="bg-white/85">
          <CardHeader>
            <Database className="mb-3 h-7 w-7 text-blue-700" />
            <CardTitle>技术实现说明</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-7 text-muted-foreground">
            <p>上传 PDF 后，系统解析文本并识别章节，生成 papers 和 paper_sections 数据。</p>
            <p>建立 RAG 索引时，系统按章节切分 chunks，生成 embedding，并写入 paper_chunks。</p>
            <p>AI 输出采用严格 JSON schema，前端再以卡片、Badge、CitationBlock 和 Quality Panel 展示。</p>
            <p>数据层优先使用 Supabase，未配置时自动 fallback 到本地 mock store，便于部署前演示。</p>
          </CardContent>
        </Card>

        <div>
          <div className="mb-5">
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.3em] text-emerald-700">Roadmap</p>
            <h2 className="font-serif text-3xl font-semibold tracking-tight">后续开发路线</h2>
          </div>
          <RoadmapTimeline />
        </div>
      </section>
    </main>
  );
}
