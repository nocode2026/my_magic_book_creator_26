import { NextRequest, NextResponse } from "next/server";
import { analyzeCharacterImage } from "@/services/openai-service";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { imageBase64 } = body;

    if (!imageBase64) {
      return NextResponse.json(
        { success: false, error: "Image data required" },
        { status: 400 }
      );
    }

    // Analyze character using GPT-4 Vision
    const description = await analyzeCharacterImage(imageBase64);

    return NextResponse.json({
      success: true,
      description,
    });
  } catch (error) {
    console.error("Character analysis error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Analysis failed",
      },
      { status: 500 }
    );
  }
}
