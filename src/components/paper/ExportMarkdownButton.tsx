"use client";

import { Download } from "lucide-react";
import { createMarkdownFileName, exportMarkdown } from "@/src/lib/export/exportMarkdown";
import type { PaperAnalysisBundle } from "@/src/types/api";
import { Button } from "@/components/ui/button";

type ExportMarkdownButtonProps = {
  analysis: PaperAnalysisBundle;
};

export function ExportMarkdownButton({ analysis }: ExportMarkdownButtonProps) {
  const handleExport = () => {
    const markdown = exportMarkdown(analysis);
    const fileName = createMarkdownFileName(analysis.paper.title);
    const blob = new Blob([markdown], {
      type: "text/markdown;charset=utf-8"
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 0);
  };

  return (
    <Button type="button" variant="outline" onClick={handleExport}>
      <Download className="h-4 w-4" />
      导出 Markdown 阅读卡片
    </Button>
  );
}
