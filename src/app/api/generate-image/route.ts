import { NextRequest, NextResponse } from "next/server";
import { generateImageWithReference } from "@/services/replicate-service";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, referenceImageBase64, style } = body;

    if (!prompt || !referenceImageBase64 || !style) {
      return NextResponse.json(
        { success: false, error: "Prompt, reference image, and style required" },
        { status: 400 }
      );
    }

    // Generate image using Flux.dev with reference image
    const imageUrl = await generateImageWithReference(prompt, referenceImageBase64, style);

    return NextResponse.json({
      success: true,
      imageUrl,
    });
  } catch (error) {
    console.error("Image generation error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Generation failed",
      },
      { status: 500 }
    );
  }
}
