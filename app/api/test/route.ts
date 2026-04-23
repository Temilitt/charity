import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    mongoUri: process.env.MONGODB_URI ? "found" : "missing",
    cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ? "found" : "missing",
    apiKey: process.env.CLOUDINARY_API_KEY ? "found" : "missing",
    apiSecret: process.env.CLOUDINARY_API_SECRET ? "found" : "missing",
  });
}