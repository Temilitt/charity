"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Donation {
  _id: string;
  title: string;
  description: string;
  category: "food" | "clothes" | "items";
  condition: "new" | "good" | "fair";
  quantity: string;
  location: string;
  donorName: string;
  imageUrl: string;
  status: "available" | "claimed";
  claimedBy?: string;
  createdAt: string;
}

const categories = ["all", "food", "clothes", "items"];

const categoryImages: Record<string, string> = {
  food: "/images/food.jpg",
  clothes: "/images/clothes.jpg",
  items: "/images/items.jpg",
};

export default function HomePage() {
  const [donations, setDonations] = useState<Donation[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [claimingId, setClaimingId] = useState<string | null>(null);
  const [claimName, setClaimName] = useState("");
  const [claimingItemId, setClaimingItemId] = useState<string | null>(null);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => { fetchDonations(); }, [activeCategory]);

  async function fetchDonations() {
    setLoading(true);
    try {
      const res = await fetch(`/api/donations?category=${activeCategory}`);
      const data = await res.json();
      if (data.success) setDonations(data.data);
    } catch {
      setMessage({ type: "error", text: "Failed to load donations." });
    } finally {
      setLoading(false);
    }
  }

  async function handleClaim(donationId: string) {
    if (!claimName.trim()) {
      setMessage({ type: "error", text: "Please enter your name to claim." });
      return;
    }
    setClaimingItemId(donationId);
    try {
      const res = await fetch(`/api/donations/${donationId}/claim`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ claimedBy: claimName }),
      });
      const data = await res.json();
      if (data.success) {
        setMessage({ type: "success", text: "Item claimed successfully!" });
        setClaimingId(null);
        setClaimName("");
        fetchDonations();
      } else {
        setMessage({ type: "error", text: data.message });
      }
    } catch {
      setMessage({ type: "error", text: "Failed to claim item." });
    } finally {
      setClaimingItemId(null);
    }
  }

  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative h-[420px] sm:h-[520px] overflow-hidden">
        <Image
          src="/images/hero.jpg"
          alt="Community sharing"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="absolute inset-0 flex flex-col justify-center px-4 sm:px-6">
          <div className="max-w-6xl mx-auto w-full">
            <p className="section-label text-gray-300 mb-4">Community Resource Sharing</p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-xl mb-6 leading-tight">
              Give what you have. Take what you need.
            </h1>
            <p className="text-gray-300 text-base sm:text-lg max-w-md mb-8">
              A free platform connecting donors with people in need across local communities.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/donate" className="btn-primary">Make a Donation</Link>
              <a href="#donations" className="btn-outline !text-white !border-white hover:!bg-white hover:!text-black">
                Browse Items
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-gray-200 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-3 gap-4 text-center">
          {[
            { number: donations.length, label: "Total Listings" },
            { number: donations.filter(d => d.status === "available").length, label: "Available Now" },
            { number: donations.filter(d => d.status === "claimed").length, label: "Claimed" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-3xl sm:text-4xl font-bold">{stat.number}</p>
              <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category Images */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold mb-8">Browse by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {Object.entries(categoryImages).map(([cat, img]) => (
            <button
              key={cat}
              onClick={() => { setActiveCategory(cat); document.getElementById("donations")?.scrollIntoView({ behavior: "smooth" }); }}
              className="relative h-48 overflow-hidden group cursor-pointer border-0 p-0"
            >
              <Image src={img} alt={cat} fill className="object-cover brightness-60 group-hover:brightness-50 transition-all duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-white text-2xl font-semibold capitalize">{cat}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Donations */}
      <section id="donations" className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">

        {/* Message */}
        {message && (
          <div className={`flex justify-between items-center px-4 py-3 mb-6 border border-black text-sm ${message.type === "success" ? "bg-black text-white" : "bg-white text-black"}`}>
            <span>{message.text}</span>
            <button onClick={() => setMessage(null)} className="ml-4 text-lg leading-none bg-transparent border-0 cursor-pointer">x</button>
          </div>
        )}

        {/* Header + Filter */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-2">Available Donations</h2>
            <p className="text-gray-500 text-sm">Browse items available in your community</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-medium uppercase tracking-wide border border-black transition-all cursor-pointer capitalize ${activeCategory === cat ? "bg-black text-white" : "bg-white text-black hover:bg-black hover:text-white"}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {loading ? (
          <div className="text-center py-20 text-gray-400 text-sm tracking-widest uppercase">Loading donations...</div>
        ) : donations.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-gray-200">
            <h3 className="font-serif text-2xl mb-3">No donations yet</h3>
            <p className="text-gray-500 mb-6 text-sm">Be the first to donate in your community.</p>
            <Link href="/donate" className="btn-primary">Make a Donation</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {donations.map((donation) => (
              <div key={donation._id} className="card">
                {/* Image */}
                <div className="relative h-52 bg-gray-100 overflow-hidden">
                  {donation.imageUrl ? (
                    <Image src={donation.imageUrl} alt={donation.title} fill className="object-cover" />
                  ) : (
                    <div className="h-full flex items-center justify-center text-gray-400 text-xs tracking-widest uppercase">
                      No Image
                    </div>
                  )}
                  <div className="absolute top-3 right-3">
                    <span className={`badge ${donation.status === "claimed" ? "badge-claimed" : ""}`}>
                      {donation.status}
                    </span>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="badge bg-white">{donation.category}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold mb-2">{donation.title}</h3>
                  <p className="text-gray-500 text-sm mb-4 leading-relaxed">
                    {donation.description.length > 80 ? donation.description.slice(0, 80) + "..." : donation.description}
                  </p>

                  <div className="border-t border-gray-100 pt-4 mb-4 flex flex-col gap-2">
                    {[
                      { label: "Condition", value: donation.condition },
                      { label: "Quantity", value: donation.quantity },
                      { label: "Location", value: donation.location },
                      { label: "Donor", value: donation.donorName },
                    ].map((item) => (
                      <div key={item.label} className="flex justify-between text-xs">
                        <span className="text-gray-400 uppercase tracking-wide">{item.label}</span>
                        <span className="font-medium capitalize">{item.value}</span>
                      </div>
                    ))}
                  </div>

                  {donation.status === "available" && (
                    <>
                      {claimingId === donation._id ? (
                        <div className="flex flex-col gap-2">
                          <input
                            type="text"
                            placeholder="Enter your name"
                            value={claimName}
                            onChange={(e) => setClaimName(e.target.value)}
                            className="text-sm py-2 px-3"
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleClaim(donation._id)}
                              disabled={claimingItemId === donation._id}
                              className="btn-primary flex-1 !py-2 text-xs disabled:opacity-60"
                            >
                              {claimingItemId === donation._id ? "Claiming..." : "Confirm"}
                            </button>
                            <button
                              onClick={() => { setClaimingId(null); setClaimName(""); }}
                              className="btn-outline flex-1 !py-2 text-xs"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <button
                          onClick={() => setClaimingId(donation._id)}
                          className="btn-primary w-full !py-3 text-sm"
                        >
                          Request Item
                        </button>
                      )}
                    </>
                  )}

                  {donation.status === "claimed" && (
                    <div className="text-center py-3 bg-gray-50 text-xs text-gray-500 tracking-wide uppercase">
                      Claimed by {donation.claimedBy}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}