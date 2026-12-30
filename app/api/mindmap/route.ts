
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request: Request) {
  try {
    const { topic, detailLevel } = await request.json();

    if (!topic?.trim()) {
      return NextResponse.json(
        { error: "Please enter a topic." },
        { status: 400 }
      );
    }

    if (topic.trim().length > 500) {
      return NextResponse.json(
        { error: "Topic must be less than 500 characters." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = `
Create a clear and educational mind map for this topic:

Topic: ${topic.trim()}
Detail level: ${detailLevel || "Medium"}

Requirements:
- Create one central topic.
- Generate 4 to 6 main branches.
- Each branch must have a short description.
- Each branch must contain 3 to 5 relevant subtopics.
- Keep subtopics concise and meaningful.
- Organize concepts logically from broad to specific.
- Avoid repeating concepts.
- Use simple language.
- Do not include markdown or explanations outside the JSON.
`;

    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: prompt,
      store: false,
      response_format: {
        type: "text",
        mime_type: "application/json",
        schema: {
          type: "object",
          properties: {
            centralTopic: {
              type: "string",
            },
            branches: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: {
                    type: "string",
                  },
                  description: {
                    type: "string",
                  },
                  subtopics: {
                    type: "array",
                    items: {
                      type: "string",
                    },
                  },
                },
                required: ["title", "description", "subtopics"],
              },
            },
          },
          required: ["centralTopic", "branches"],
        },
      },
    });

    const output = interaction.output_text?.trim();

    if (!output) {
      throw new Error("Gemini returned an empty response.");
    }

    const mindMap = JSON.parse(output);

    if (
      typeof mindMap.centralTopic !== "string" ||
      !Array.isArray(mindMap.branches) ||
      mindMap.branches.length === 0
    ) {
      throw new Error("Invalid mind map format.");
    }

    const validBranches = mindMap.branches.filter(
      (branch: {
        title?: unknown;
        description?: unknown;
        subtopics?: unknown;
      }) =>
        typeof branch.title === "string" &&
        typeof branch.description === "string" &&
        Array.isArray(branch.subtopics) &&
        branch.subtopics.every(
          (item: unknown) => typeof item === "string"
        )
    );

    if (validBranches.length === 0) {
      throw new Error("No valid branches generated.");
    }

    return NextResponse.json({
      mindMap: {
        centralTopic: mindMap.centralTopic,
        branches: validBranches,
      },
    });
  } catch (error) {
    console.error("Mind map generation error:", error);

    return NextResponse.json(
      { error: "Unable to generate mind map. Please try again." },
      { status: 500 }
    );
  }
}
