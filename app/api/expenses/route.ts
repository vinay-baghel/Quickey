import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Expense from "@/models/Expense";

const categories = ["Food", "Travel", "Software", "Marketing", "Other"];

const paymentMethods = [
  "UPI",
  "Cash",
  "Credit Card",
  "Debit Card",
  "Bank Transfer",
];

async function getAuthenticatedUser() {
  const { userId } = await auth();
  return userId;
}

// GET: Fetch user's expenses
export async function GET() {
  try {
    const userId = await getAuthenticatedUser();

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const expenses = await Expense.find({ userId })
      .sort({ date: -1, createdAt: -1 })
      .lean();

    return NextResponse.json({ expenses });
  } catch (error) {
    console.error("Fetch expenses error:", error);

    return NextResponse.json(
      { message: "Failed to fetch expenses" },
      { status: 500 }
    );
  }
}

// POST: Create expense
export async function POST(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUser();

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const title = String(body.title || "").trim();
    const amount = Number(body.amount);
    const category = body.category;
    const date = body.date;
    const payment = body.payment;

    if (!title || title.length > 150) {
      return NextResponse.json(
        { message: "Enter a valid expense name." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { message: "Enter a valid amount." },
        { status: 400 }
      );
    }

    if (!categories.includes(category)) {
      return NextResponse.json(
        { message: "Invalid category." },
        { status: 400 }
      );
    }

    if (!paymentMethods.includes(payment)) {
      return NextResponse.json(
        { message: "Invalid payment method." },
        { status: 400 }
      );
    }

    if (
      typeof date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(`${date}T00:00:00Z`)) ||
      new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date
    ) {
      return NextResponse.json(
        { message: "Enter a valid date." },
        { status: 400 }
      );
    }

    await connectDB();

    const expense = await Expense.create({
      userId,
      title,
      amount,
      category,
      date,
      payment,
    });

    return NextResponse.json(
      { expense },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create expense error:", error);

    return NextResponse.json(
      { message: "Failed to save expense" },
      { status: 500 }
    );
  }
}

// PATCH: Update expense
export async function PATCH(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUser();

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();

    if (!body.id) {
      return NextResponse.json(
        { message: "Expense ID is required." },
        { status: 400 }
      );
    }

    const title = String(body.title || "").trim();
    const amount = Number(body.amount);
    const category = body.category;
    const date = body.date;
    const payment = body.payment;

    if (!title || title.length > 150) {
      return NextResponse.json(
        { message: "Enter a valid expense name." },
        { status: 400 }
      );
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      return NextResponse.json(
        { message: "Enter a valid amount." },
        { status: 400 }
      );
    }

    if (!categories.includes(category)) {
      return NextResponse.json(
        { message: "Invalid category." },
        { status: 400 }
      );
    }

    if (!paymentMethods.includes(payment)) {
      return NextResponse.json(
        { message: "Invalid payment method." },
        { status: 400 }
      );
    }

    if (
      typeof date !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      !Number.isFinite(Date.parse(`${date}T00:00:00Z`)) ||
      new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10) !== date
    ) {
      return NextResponse.json(
        { message: "Enter a valid date." },
        { status: 400 }
      );
    }

    await connectDB();

    const expense = await Expense.findOneAndUpdate(
      {
        _id: body.id,
        userId,
      },
      {
        title,
        amount,
        category,
        date,
        payment,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!expense) {
      return NextResponse.json(
        { message: "Expense not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ expense });
  } catch (error) {
    console.error("Update expense error:", error);

    return NextResponse.json(
      { message: "Failed to update expense" },
      { status: 500 }
    );
  }
}

// DELETE: Remove expense
export async function DELETE(request: NextRequest) {
  try {
    const userId = await getAuthenticatedUser();

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await request.json();

    if (!id) {
      return NextResponse.json(
        { message: "Expense ID is required." },
        { status: 400 }
      );
    }

    await connectDB();

    const expense = await Expense.findOneAndDelete({
      _id: id,
      userId,
    });

    if (!expense) {
      return NextResponse.json(
        { message: "Expense not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Expense deleted successfully.",
    });
  } catch (error) {
    console.error("Delete expense error:", error);

    return NextResponse.json(
      { message: "Failed to delete expense" },
      { status: 500 }
    );
  }
}