
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request: Request) {
  try {
    const { text, length } = await request.json();

    if (!text?.trim()) {
      return NextResponse.json(
        { error: "Please enter some text to summarize." },
        { status: 400 }
      );
    }

    if (text.length > 20000) {
      return NextResponse.json(
        { error: "Text must be less than 20,000 characters." },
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
      You are a professional text summarization assistant.

      Summarize the following text.

      Summary length: ${length || "Medium"}

      Requirements:
      - Preserve the original meaning.
      - Include the most important information.
      - Avoid adding facts not present in the text.
      - Use clear and simple language.
      - After the summary, provide 3-5 key points.
      - Format the response using headings:
        SUMMARY
        KEY POINTS

      Text:
      ${text}
    `;

    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: prompt,
      store: false,
    });

    const summary = interaction.output_text?.trim();

    if (!summary) {
      throw new Error("Gemini returned an empty response.");
    }

    return NextResponse.json({ summary });
  } catch (error) {
    console.error("Text summarizer error:", error);

    return NextResponse.json(
      { error: "Unable to summarize text. Please try again." },
      { status: 500 }
    );
  }
}
