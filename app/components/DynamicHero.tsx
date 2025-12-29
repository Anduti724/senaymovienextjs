"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

interface DynamicHeroProps {
  items: any[];
  title: string;
  subtitle: string;
  type: "movie" | "series";
}

export default function DynamicHero({ items, title, subtitle }: DynamicHeroProps) {
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    if (items.length === 0) return;
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % items.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [items]);

  const currentHero = items[heroIndex] || null;
  const heroImage = currentHero
    ? currentHero.backdrop_path
      ? `https://image.tmdb.org/t/p/original${currentHero.backdrop_path}`
      : currentHero.img ||
        "https://images.unsplash.com/photo-1596727147705-54a9d0820948?q=80&w=2000"
    : "https://images.unsplash.com/photo-1596727147705-54a9d0820948?q=80&w=2000";

  return (
    <section className="relative h-[65vh] w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/30 via-[#0a0a0a]/80 to-[#0a0a0a] z-10" />
        <div className="absolute inset-0 bg-orange-900/10 mix-blend-overlay z-10" />
        {/* Dynamic Background Image */}
        <div
          key={heroIndex}
          className="absolute inset-0 animate-in fade-in duration-[2000ms]"
        >
          <Image
            src={heroImage}
            fill
            priority
            sizes="100vw"
            className="object-cover scale-105 animate-pulse-slow"
            style={{ animationDuration: "25s" }}
            alt="Hero"
          />
        </div>
      </div>
      <div className="relative z-20 text-center space-y-6 px-6 max-w-4xl mx-auto">
        <button
          onClick={() => (window.location.href = "/")}
          className="absolute top-8 left-8 md:-left-32 lg:-left-64 z-50 group flex items-center gap-2 text-zinc-400 hover:text-white transition-all bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/5 hover:border-white/20 hidden md:flex"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="text-xs font-bold uppercase tracking-wider">
            Return Home
          </span>
        </button>
        {/* Mobile Back Button (Fixed) */}
        <button
          onClick={() => (window.location.href = "/")}
          className="fixed top-20 left-4 z-50 p-3 bg-black/50 backdrop-blur-md rounded-full border border-white/10 md:hidden"
        >
          <ArrowLeft size={16} className="text-white" />
        </button>

        <h1 className="text-[12vw] md:text-[8vw] font-black leading-[0.85] tracking-tighter uppercase italic text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-zinc-400 font-light max-w-xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
