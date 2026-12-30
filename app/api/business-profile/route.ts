
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import connectDB from "@/lib/mongodb";
import BusinessProfile from "@/models/BusinessProfile";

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

    const profile = await BusinessProfile.findOne({ userId }).lean();

    return NextResponse.json({
      profile: profile || {
        businessName: "",
        businessEmail: "",
        businessAddress: "",
      },
    });
  } catch (error) {
    console.error("Business profile fetch error:", error);

    return NextResponse.json(
      { error: "Unable to fetch business profile." },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await request.json();

    const businessName = String(body.businessName || "").trim();
    const businessEmail = String(body.businessEmail || "").trim();
    const businessAddress = String(body.businessAddress || "").trim();

    await connectDB();

    const profile = await BusinessProfile.findOneAndUpdate(
      { userId },
      {
        $set: {
          businessName,
          businessEmail,
          businessAddress,
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
      }
    );

    return NextResponse.json({
      message: "Business profile saved successfully.",
      profile,
    });
  } catch (error) {
    console.error("Business profile update error:", error);

    return NextResponse.json(
      { error: "Unable to save business profile." },
      { status: 500 }
    );
  }
}
