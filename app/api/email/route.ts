
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";

export async function POST(request: Request) {
  try {
    const { recipient, purpose, keyPoints, tone } =
      await request.json();

    if (!purpose?.trim()) {
      return NextResponse.json(
        { error: "Please enter the email purpose." },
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
      Write a well-structured email based on the following details.

      Recipient name: ${recipient?.trim() || "Not specified"}
      Email purpose: ${purpose}
      Important points: ${keyPoints?.trim() || "None provided"}
      Tone: ${tone || "Professional"}

      Requirements:
      - Include a suitable subject line.
      - Write a natural and clear email.
      - Include an appropriate greeting and closing.
      - Do not invent facts or commitments.
      - Keep the email concise.
      - Return only the email draft.
    `;

    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: prompt,
      store: false,
    });

    const email = interaction.output_text?.trim();

    if (!email) {
      throw new Error("Gemini returned an empty response.");
    }

    return NextResponse.json({ email });
  } catch (error) {
    console.error("Email generator error:", error);

    return NextResponse.json(
      { error: "Unable to generate email. Please try again." },
      { status: 500 }
    );
  }
}
