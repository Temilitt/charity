import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Donation from "@/models/Donation";
import { v2 as cloudinary } from "cloudinary";

export const runtime = "nodejs";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// GET — fetch all donations with optional category filter
export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const status = searchParams.get("status");

    const filter: Record<string, string> = {};
    if (category && category !== "all") filter.category = category;
    if (status) filter.status = status;

    const donations = await Donation.find(filter).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, data: donations }, { status: 200 });
  } catch (error) {
    console.error("GET /api/donations error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch donations" },
      { status: 500 }
    );
  }
}

// POST — create a new donation
export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const formData = await request.formData();

    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const category = formData.get("category") as string;
    const condition = formData.get("condition") as string;
    const quantity = formData.get("quantity") as string;
    const location = formData.get("location") as string;
    const donorName = formData.get("donorName") as string;
    const donorPhone = formData.get("donorPhone") as string;
    const imageFile = formData.get("image") as File | null;

    // Validate required fields
    if (
      !title ||
      !description ||
      !category ||
      !condition ||
      !quantity ||
      !location ||
      !donorName ||
      !donorPhone
    ) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    let imageUrl = "";

    // Upload image to Cloudinary if provided
    if (imageFile && imageFile.size > 0) {
      const arrayBuffer = await imageFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const uploadResult = await new Promise<{ secure_url: string }>((resolve, reject) => {
        cloudinary.uploader
          .upload_stream({ folder: "charity" }, (error, result) => {
            if (error || !result) return reject(error);
            resolve(result as { secure_url: string });
          })
          .end(buffer);
      });

      imageUrl = uploadResult.secure_url;
    }

    const donation = await Donation.create({
      title,
      description,
      category,
      condition,
      quantity,
      location,
      donorName,
      donorPhone,
      imageUrl,
    });

    return NextResponse.json({ success: true, data: donation }, { status: 201 });
  } catch (error) {
    console.error("POST /api/donations error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to create donation" },
      { status: 500 }
    );
  }
}
