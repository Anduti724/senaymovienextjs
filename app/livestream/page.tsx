"use client";
import React, { useState } from "react";
import LivestreamGrid, { Livestream } from "./MovieGrid";
import { ArrowLeft } from "lucide-react";

const categories = ["All", "Music", "Talk", "Events", "Education"];
const mockLivestreams: Livestream[] = [
  {
    id: 1,
    title: "Ethio Jazz Live",
    cat: "Music",
    rating: "LIVE",
    img: "https://images.unsplash.com/photo-1519125323398-675f0ddb6308",
  },
  {
    id: 2,
    title: "Addis Talks",
    cat: "Talk",
    rating: "LIVE",
    img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  },
  {
    id: 3,
    title: "Cultural Fest",
    cat: "Events",
    rating: "LIVE",
    img: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca",
  },
  {
    id: 4,
    title: "Learn Amharic",
    cat: "Education",
    rating: "LIVE",
    img: "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99",
  },
];

export default function LivestreamPage() {
  const [selectedCat, setSelectedCat] = useState("All");
  const [page, setPage] = useState(1);
  // In real app, fetch livestreams by category and page
  const livestreams = mockLivestreams;

  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans selection:bg-orange-600">
      {/* Hero Section */}
      <section className="relative h-[60vh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-[#020202]/80 to-[#020202] z-10" />
          <div className="absolute inset-0 bg-red-900/10 mix-blend-overlay z-10" />
          <img
            src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover scale-110"
            alt="Hero"
          />
        </div>
        
        <div className="relative z-20 text-center space-y-8 px-6">
           <button
              onClick={() => window.location.href = '/'}
              className="absolute top-8 left-8 md:-left-32 lg:-left-64 z-50 group flex items-center gap-2 text-zinc-400 hover:text-white transition-all bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/5 hover:border-white/20 hidden md:flex"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform"/>
              <span className="text-xs font-bold uppercase tracking-wider">Return Home</span>
          </button>
           {/* Mobile Back Button (Fixed) */}
           <button
              onClick={() => window.location.href = '/'}
              className="fixed top-20 left-4 z-50 p-3 bg-black/50 backdrop-blur-md rounded-full border border-white/10 md:hidden"
            >
              <ArrowLeft size={16} className="text-white"/>
          </button>

          <h1 className="text-[10vw] font-black leading-[0.75] tracking-[-0.08em] uppercase italic">
            LIVESTREAM
          </h1>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto">
            Watch live music, talks, and events from Ethiopia and beyond. 100%
            Free.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-4 mb-16 justify-center mt-10">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-8 py-3 rounded-full border border-white/5 bg-zinc-900/30 text-[10px] font-black uppercase tracking-widest transition-all ${
              selectedCat === cat
                ? "bg-orange-600 border-orange-600 text-white"
                : "hover:bg-orange-600 hover:border-orange-600"
            }`}
            onClick={() => setSelectedCat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Livestream Grid */}
      <main className="relative z-30 px-6 md:px-12 lg:px-24 pb-40">
        <LivestreamGrid livestreams={livestreams} />

        {/* Pagination Controls */}
        <div className="flex justify-center mt-16 gap-4">
          <button
            className="px-6 py-2 rounded-full border border-white/10 bg-zinc-900/30 text-xs font-black uppercase tracking-widest hover:bg-orange-600 hover:border-orange-600 transition-all disabled:opacity-30"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Previous
          </button>
          <span className="px-4 py-2 text-zinc-400 font-black">
            Page {page}
          </span>
          <button
            className="px-6 py-2 rounded-full border border-white/10 bg-zinc-900/30 text-xs font-black uppercase tracking-widest hover:bg-orange-600 hover:border-orange-600 transition-all"
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      </main>
    </div>
  );
}
