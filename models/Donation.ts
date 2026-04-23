import mongoose, { Schema, Document } from "mongoose";

export interface IDonation extends Document {
  title: string;
  description: string;
  category: "food" | "clothes" | "items";
  condition: "new" | "good" | "fair";
  quantity: string;
  location: string;
  donorName: string;
  donorPhone: string;
  imageUrl: string;
  status: "available" | "claimed";
  claimedBy: string | null;
  claimedAt: Date | null;
  createdAt: Date;
}

const DonationSchema = new Schema<IDonation>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["food", "clothes", "items"],
      required: true,
    },
    condition: {
      type: String,
      enum: ["new", "good", "fair"],
      required: true,
    },
    quantity: { type: String, required: true },
    location: { type: String, required: true, trim: true },
    donorName: { type: String, required: true, trim: true },
    donorPhone: { type: String, required: true, trim: true },
    imageUrl: { type: String, default: "" },
    status: {
      type: String,
      enum: ["available", "claimed"],
      default: "available",
    },
    claimedBy: { type: String, default: null },
    claimedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

const Donation =
  mongoose.models.Donation ||
  mongoose.model<IDonation>("Donation", DonationSchema);

export default Donation;