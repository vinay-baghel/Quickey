
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenAI } from "@google/genai";
import connectDB from "@/lib/mongodb";
import Reminder from "@/models/Reminder";

export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const reminders = await Reminder.find({ userId })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ reminders });
  } catch (error) {
    console.error("Fetch reminders error:", error);

    return NextResponse.json(
      { error: "Unable to fetch reminders." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { customerName, amount, dueDate, tone } =
      await request.json();

    if (
      !customerName?.trim() ||
      !amount ||
      !dueDate ||
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      return NextResponse.json(
        { error: "Please provide valid payment details." },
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
      Write a professional payment reminder message.

      Customer name: ${customerName}
      Pending amount: ₹${amount}
      Due date: ${dueDate}
      Tone: ${tone || "Friendly"}

      Requirements:
      - Keep the message concise and natural.
      - Mention the pending amount and due date.
      - Include a polite call to action.
      - Do not create fake payment links.
      - Return only the reminder message.
    `;

    const interaction = await ai.interactions.create({
      model: "gemini-3.5-flash-lite",
      input: prompt,
      store: false,
    });

    const message = interaction.output_text?.trim();

    if (!message) {
      throw new Error("Gemini returned an empty response.");
    }

    await connectDB();

    const reminder = await Reminder.create({
      userId,
      customerName: customerName.trim(),
      amount: Number(amount),
      dueDate,
      tone: tone || "Friendly",
      message,
    });

    return NextResponse.json(
      {
        message,
        reminder,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Payment reminder error:", error);

    return NextResponse.json(
      { error: "Unable to generate or save reminder. Please try again." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await request.json();

    if (!id) {
      return NextResponse.json(
        { error: "Reminder ID is required." },
        { status: 400 }
      );
    }

    await connectDB();

    const reminder = await Reminder.findOneAndDelete({
      _id: id,
      userId,
    });

    if (!reminder) {
      return NextResponse.json(
        { error: "Reminder not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Reminder deleted successfully.",
    });
  } catch (error) {
    console.error("Delete reminder error:", error);

    return NextResponse.json(
      { error: "Unable to delete reminder." },
      { status: 500 }
    );
  }
}
