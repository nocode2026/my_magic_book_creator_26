import { NextRequest, NextResponse } from "next/server";
import { generateStory } from "@/services/openai-service";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { characterNames, ageGroup, theme, subject, style } = body;

    // Validation
    if (
      !characterNames ||
      !Array.isArray(characterNames) ||
      characterNames.length === 0
    ) {
      return NextResponse.json(
        { error: "Character names are required" },
        { status: 400 }
      );
    }

    if (!ageGroup || !theme || !subject || !style) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    console.log("Generating story with params:", {
      characterNames,
      ageGroup,
      theme,
      subject,
      style,
    });

    // Generate story
    const story = await generateStory({
      characterNames,
      ageGroup,
      theme,
      subject,
      style,
    });

    return NextResponse.json({
      success: true,
      story,
      message: "Story generated successfully",
    });
  } catch (error: any) {
    console.error("Error in POST /api/books/generate:", error);
    return NextResponse.json(
      {
        error: error.message || "Failed to generate story",
        details: error.toString(),
      },
      { status: 500 }
    );
  }
}
