export const runtime = "nodejs";

import { NextRequest, NextResponse } from "next/server";
import mammoth from "mammoth";
import { extractText } from "unpdf";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const fileData = formData.get("file");

    if (!fileData) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }
    if (!(fileData instanceof File)) {
      return NextResponse.json({ error: "Invalid file type" }, { status: 400 });
    }

    const bytes = await fileData.arrayBuffer();
    const uint8Array = new Uint8Array(bytes);
    const buffer = Buffer.from(bytes); // Keep this for DOCX
    let extractedText = "";

    if (fileData.type === "application/pdf") {
      // Use unpdf for PDF parsing - simple and reliable
      const { text } = await extractText(uint8Array);
      extractedText = Array.isArray(text) ? text.join("") : text;
    } else if (
      fileData.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const result = await mammoth.extractRawText({ buffer });
      extractedText = result.value;
    } else {
      return NextResponse.json(
        { error: "Unsupported file type. Please upload PDF or DOCX" },
        { status: 400 },
      );
    }

    extractedText = extractedText.trim().replace(/\s+/g, " ");

    if (!extractedText) {
      return NextResponse.json(
        { error: "No text could be extracted from the file" },
        { status: 400 },
      );
    }

    return NextResponse.json({
      success: true,
      text: extractedText,
      fileName: fileData.name,
      fileType: fileData.type,
    });
  } catch (error) {
    console.error("Error parsing resume:", error);
    return NextResponse.json(
      { error: "Failed to parse resume. Please try again." },
      { status: 500 },
    );
  }
}
