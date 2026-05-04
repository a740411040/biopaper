import { FileCheck2, LockKeyhole, Microscope, ShieldCheck } from "lucide-react";
import { UploadDropzone } from "@/src/components/upload/UploadDropzone";
import { Card } from "@/components/ui/card";

const notes = [
  {
    title: "支持内容",
    description: "英文生命科学论文 PDF，优先适配可复制文本型 PDF。",
    icon: FileCheck2
  },
  {
    title: "分析流程",
    description: "解析 PDF → 识别章节 → 创建论文记录 → 进入 AI 工作台。",
    icon: Microscope
  },
  {
    title: "隐私提示",
    description: "开发模式默认本地保存；配置 Supabase 后写入你的项目数据库。",
    icon: LockKeyhole
  }
];

export default function UploadPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <section className="mb-8 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary">Upload Paper</p>
          <h1 className="font-serif text-4xl font-semibold tracking-tight md:text-5xl">
            上传一篇英文论文，启动完整 AI 文献阅读流程。
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-muted-foreground">
            BioPaper AI 会先解析 PDF 文本并建立基础文献记录，随后你可以继续生成摘要、提取实体、建立 RAG 索引并导出 Markdown 阅读卡片。
          </p>
        </div>
        <Card className="bg-emerald-50/80 p-5">
          <div className="flex gap-3">
            <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <p className="font-semibold text-emerald-900">科研数据意识</p>
              <p className="mt-2 text-sm leading-7 text-emerald-800">
                请不要上传包含未公开敏感数据的论文或内部材料。生产部署建议启用 Supabase Storage 权限策略。
              </p>
            </div>
          </div>
        </Card>
      </section>

      <UploadDropzone />

      <section className="mt-8 grid gap-4 md:grid-cols-3">
        {notes.map((note) => (
          <Card key={note.title} className="bg-white/85 p-5">
            <note.icon className="mb-4 h-5 w-5 text-blue-700" />
            <p className="font-semibold">{note.title}</p>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{note.description}</p>
          </Card>
        ))}
      </section>
    </main>
  );
}
