import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Donation from "@/models/Donation";

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();

    const { id } = params;
    const body = await request.json();
    const { claimedBy } = body;

    if (!claimedBy || claimedBy.trim() === "") {
      return NextResponse.json(
        { success: false, message: "Your name is required to claim an item" },
        { status: 400 }
      );
    }

    const donation = await Donation.findById(id);

    if (!donation) {
      return NextResponse.json(
        { success: false, message: "Donation not found" },
        { status: 404 }
      );
    }

    if (donation.status === "claimed") {
      return NextResponse.json(
        { success: false, message: "This item has already been claimed" },
        { status: 409 }
      );
    }

    donation.status = "claimed";
    donation.claimedBy = claimedBy.trim();
    donation.claimedAt = new Date();
    await donation.save();

    return NextResponse.json(
      { success: true, message: "Item claimed successfully", data: donation },
      { status: 200 }
    );
  } catch (error) {
    console.error("PATCH /api/donations/[id]/claim error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to claim donation" },
      { status: 500 }
    );
  }
}