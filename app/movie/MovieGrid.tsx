"use client";
import React from "react";
import Link from "next/link";
import { Play } from "lucide-react";

// Accepts TMDB movie objects directly
export interface Movie {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string;
  vote_average?: number;
  genre_ids?: number[];
  cat?: string;
  rating?: string | number;
  img?: string;
}

import Image from "next/image";

// ... existing imports

export default function MovieGrid({ movies }: { movies: Movie[] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-32 gap-x-12">
      {movies.map((movie, idx) => {
        const img = movie.poster_path
          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
          : movie.img ||
            "https://images.unsplash.com/photo-1616530940355-351fabd9524b";
        const rating = movie.vote_average ?? movie.rating ?? "N/A";
        const cat = movie.cat || (movie.genre_ids && movie.genre_ids[0]) || "";
        const title = movie.title || movie.name || "Untitled";
        return (
          <Link
            href={`/movie/${movie.id}`} 
            key={movie.id}
            className={`group relative cursor-pointer ${
              idx % 2 !== 0 ? "md:translate-y-24" : ""
            }`}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-900 border border-white/5 group-hover:border-orange-500/30 transition-colors">
              <Image
                src={img}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                alt={title}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              {/* Info Overlay */}
              <div className="absolute top-6 left-6 right-6 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded border border-white/10 flex items-center gap-2">
                  <span className="text-[10px] font-black text-orange-500">
                    ★
                  </span>
                  <span className="text-[10px] font-black">{rating}</span>
                </div>
                <div className="bg-white p-3 rounded-full text-black shadow-lg shadow-white/10 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                  <Play size={12} fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-8 left-8 right-8 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <p className="text-[10px] font-black uppercase tracking-widest text-orange-500 mb-2">
                  {cat}
                </p>
                <h3 className="text-3xl font-black italic uppercase leading-none tracking-tighter">
                  {title}
                </h3>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
