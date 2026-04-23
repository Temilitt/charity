"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function DonatePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "", description: "", category: "", condition: "",
    quantity: "", location: "", donorName: "", donorPhone: "",
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const data = new FormData(e.currentTarget);
      const res = await fetch("/api/donations", { method: "POST", body: data });
      const result = await res.json();
      if (result.success) {
        setMessage({ type: "success", text: "Donation posted! Redirecting..." });
        setTimeout(() => router.push("/"), 2000);
      } else {
        setMessage({ type: "error", text: result.message || "Something went wrong." });
      }
    } catch {
      setMessage({ type: "error", text: "Failed to submit. Please try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white">

      {/* Header */}
      <section className="border-b border-gray-200 bg-gray-50 px-4 sm:px-6 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto">
          <p className="section-label mb-3">Make a Difference</p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-4">Post a Donation</h1>
          <p className="text-gray-500 text-base max-w-lg">
            Fill in the details below. Someone in your community will be grateful for what you share.
          </p>
        </div>
      </section>

      {/* Body */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Form — takes 2 cols on large */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 flex flex-col gap-10">

            {message && (
              <div className={`px-4 py-3 border border-black text-sm ${message.type === "success" ? "bg-black text-white" : "bg-white text-black"}`}>
                {message.text}
              </div>
            )}

            {/* Item Details */}
            <div>
              <h2 className="font-serif text-xl font-semibold border-b border-gray-200 pb-3 mb-6">Item Details</h2>
              <div className="flex flex-col gap-5">
                <div>
                  <label htmlFor="title">Item Title</label>
                  <input id="title" name="title" type="text" placeholder="e.g. Bag of rice, Winter jacket" value={formData.title} onChange={handleChange} required />
                </div>
                <div>
                  <label htmlFor="description">Description</label>
                  <textarea id="description" name="description" placeholder="Describe the item..." value={formData.description} onChange={handleChange} required rows={4} className="resize-y" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="category">Category</label>
                    <select id="category" name="category" value={formData.category} onChange={handleChange} required>
                      <option value="">Select category</option>
                      <option value="food">Food</option>
                      <option value="clothes">Clothes</option>
                      <option value="items">Items</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="condition">Condition</label>
                    <select id="condition" name="condition" value={formData.condition} onChange={handleChange} required>
                      <option value="">Select condition</option>
                      <option value="new">New</option>
                      <option value="good">Good</option>
                      <option value="fair">Fair</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="quantity">Quantity</label>
                  <input id="quantity" name="quantity" type="text" placeholder="e.g. 2 bags, 5 pieces" value={formData.quantity} onChange={handleChange} required />
                </div>
              </div>
            </div>

            {/* Photo */}
            <div>
              <h2 className="font-serif text-xl font-semibold border-b border-gray-200 pb-3 mb-6">Photo</h2>
              <label htmlFor="image">Upload Image (optional)</label>
              <input id="image" name="image" type="file" accept="image/*" onChange={handleImageChange} className="border-0 px-0 text-sm" />
              {imagePreview && (
                <div className="relative mt-4 h-48 border border-gray-200 overflow-hidden">
                  <Image src={imagePreview} alt="Preview" fill className="object-cover" />
                </div>
              )}
            </div>

            {/* Contact */}
            <div>
              <h2 className="font-serif text-xl font-semibold border-b border-gray-200 pb-3 mb-6">Your Details</h2>
              <div className="flex flex-col gap-5">
                <div>
                  <label htmlFor="donorName">Full Name</label>
                  <input id="donorName" name="donorName" type="text" placeholder="Your name" value={formData.donorName} onChange={handleChange} required />
                </div>
                <div>
                  <label htmlFor="donorPhone">Phone Number</label>
                  <input id="donorPhone" name="donorPhone" type="tel" placeholder="e.g. 08012345678" value={formData.donorPhone} onChange={handleChange} required />
                </div>
                <div>
                  <label htmlFor="location">Location / Area</label>
                  <input id="location" name="location" type="text" placeholder="e.g. Bodija, Ibadan" value={formData.location} onChange={handleChange} required />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`btn-primary w-full !py-4 text-base ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
            >
              {loading ? "Posting Donation..." : "Post Donation"}
            </button>
          </form>

          {/* Sidebar */}
          <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
            <div className="border border-gray-200 p-6 sm:p-8">
              <h3 className="font-serif text-lg font-semibold mb-6">How it works</h3>
              <div className="flex flex-col gap-6">
                {[
                  { step: "01", title: "Post your item", desc: "Fill in the details and upload a photo." },
                  { step: "02", title: "Someone requests it", desc: "A community member clicks Request Item." },
                  { step: "03", title: "Arrange handoff", desc: "Connect via phone and arrange pickup." },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <span className="font-serif text-2xl font-bold text-gray-200 min-w-[36px]">{item.step}</span>
                    <div>
                      <p className="font-semibold text-sm mb-1">{item.title}</p>
                      <p className="text-xs text-gray-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-gray-200 bg-gray-50 p-6 sm:p-8">
              <h3 className="font-serif text-lg font-semibold mb-5">Donation Tips</h3>
              <div className="flex flex-col gap-3">
                {[
                  "Be honest about the condition of items",
                  "Add a clear photo for faster claims",
                  "Include your exact area for easy pickup",
                  "Respond quickly when someone claims",
                ].map((tip) => (
                  <p key={tip} className="text-xs text-gray-500 leading-relaxed pl-3 border-l-2 border-black">
                    {tip}
                  </p>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}