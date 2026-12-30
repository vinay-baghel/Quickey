
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import connectDB from "@/lib/mongodb";
import Invoice from "@/models/Invoice";



export async function GET() {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const invoices = await Invoice.find({ userId })
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ invoices });
  } catch (error) {
    console.error("GET invoices error:", error);

    return NextResponse.json(
      { message: "Failed to fetch invoices" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();

    await connectDB();

    const {
      business,
      businessEmail,
      businessAddress,
      customer,
      email,
      customerAddress,
      invoiceNumber,
      date,
      dueDate,
      currency,
      status,
      items,
      tax,
      discount,
      notes,
      paymentInstructions,
      logo,
      logoFormat,
    } = body;

    if (
      !business?.trim() ||
      !customer?.trim() ||
      !invoiceNumber?.trim()
    ) {
      return NextResponse.json(
        { message: "Business, customer and invoice number are required" },
        { status: 400 }
      );
    }

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { message: "At least one invoice item is required" },
        { status: 400 }
      );
    }

    const validItems = items.map((item) => ({
      id: Number(item.id),
      description: String(item.description || ""),
      quantity: Number(item.quantity),
      unit: String(item.unit || "pcs"),
      price: Number(item.price),
    }));

    const invalidItem = validItems.some(
      (item) =>
        !item.description.trim() ||
        !Number.isFinite(item.quantity) ||
        item.quantity <= 0 ||
        !Number.isFinite(item.price) ||
        item.price < 0
    );

    if (invalidItem) {
      return NextResponse.json(
        { message: "Please enter valid invoice items" },
        { status: 400 }
      );
    }

    const subtotal = validItems.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0
    );

    const discountAmount = subtotal * (Number(discount || 0) / 100);
    const taxableAmount = subtotal - discountAmount;
    const taxAmount = taxableAmount * (Number(tax || 0) / 100);
    const total = taxableAmount + taxAmount;

    const invoice = await Invoice.create({
      userId,
      business,
      businessEmail,
      businessAddress,
      customer,
      email,
      customerAddress,
      invoiceNumber,
      date,
      dueDate,
      currency,
      status,
      items: validItems,
      tax: Number(tax || 0),
      discount: Number(discount || 0),
      notes,
      paymentInstructions,
      logo: logo || null,
      logoFormat: logoFormat || "PNG",
      subtotal,
      discountAmount,
      taxAmount,
      total,
    });

    return NextResponse.json(
      {
        message: "Invoice saved successfully",
        invoice,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST invoice error:", error);

    return NextResponse.json(
      { message: "Failed to save invoice" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    const { id } = await request.json();

    if (!id) {
      return NextResponse.json(
        { message: "Invoice ID is required" },
        { status: 400 }
      );
    }

    await connectDB();

    const deletedInvoice = await Invoice.findOneAndDelete({
      _id: id,
      userId,
    });

    if (!deletedInvoice) {
      return NextResponse.json(
        { message: "Invoice not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      message: "Invoice deleted successfully",
    });
  } catch (error) {
    console.error("DELETE invoice error:", error);

    return NextResponse.json(
      { message: "Failed to delete invoice" },
      { status: 500 }
    );
  }
}
