import { NextResponse } from "next/server";
import { parsePdf } from "@/src/lib/pdf/parsePdf";
import { createPaperId, saveUploadedFile, saveUploadedPaperRecord } from "@/src/lib/storage/paperStore";

export const runtime = "nodejs";
export const maxDuration = 60;

const MAX_FILE_SIZE = 30 * 1024 * 1024;

function isPdfFile(file: File) {
  return file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
}

function errorResponse(message: string, status = 400) {
  return NextResponse.json(
    {
      ok: false,
      error: message
    },
    { status }
  );
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return errorResponse("没有收到 PDF 文件，请重新选择文件。");
    }

    if (!isPdfFile(file)) {
      return errorResponse("文件类型不正确。BioPaper AI 当前只支持 PDF 文件。");
    }

    if (file.size > MAX_FILE_SIZE) {
      return errorResponse("PDF 文件超过 30MB，请压缩后再上传。");
    }

    if (file.size === 0) {
      return errorResponse("PDF 文件为空，请重新选择有效文件。");
    }

    const paperId = createPaperId();
    const buffer = Buffer.from(await file.arrayBuffer());
    const uploadPath = await saveUploadedFile({
      paperId,
      fileName: file.name,
      buffer
    });
    const parseResult = await parsePdf(buffer);
    const record = await saveUploadedPaperRecord({
      paperId,
      fileName: file.name,
      fileUrl: `local://${uploadPath}`,
      parseResult
    });

    return NextResponse.json({
      ok: true,
      paperId: record.paper.id,
      paper: record.paper,
      metadata: {
        title: record.paper.title,
        authors: record.paper.authors,
        abstract: record.paper.abstract,
        doi: record.paper.doi,
        year: record.paper.year,
        pageCount: record.paper.pageCount
      },
      parseResult: {
        fullText: parseResult.fullText,
        pageTexts: parseResult.pageTexts,
        estimatedPageCount: parseResult.estimatedPageCount,
        detectedTitle: parseResult.detectedTitle,
        detectedAbstract: parseResult.detectedAbstract,
        possibleSections: parseResult.possibleSections
      }
    });
  } catch (error) {
    console.error("[BioPaper upload error]", error);

    return errorResponse(
      "PDF 上传或解析失败。请确认文件不是扫描版图片 PDF，也没有加密保护。",
      500
    );
  }
}
