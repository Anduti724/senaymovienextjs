"use client";
import React from "react";
import { useRouter } from "next/navigation";

export function CategoryFilter({
  categories,
  selected,
  activeColorClass,
}: {
  categories: string[];
  selected: string;
  activeColorClass: string;
}) {
  const router = useRouter();

  const handleSelect = (cat: string) => {
    // Determine base URL from current location (movie or series)
    // Or simpler: pass base path as prop?
    // We can use URLSearchParams to preserve other params if we wanted, 
    // but here we just want to change 'cat' and reset 'page' to 1.
    const url = new URL(window.location.href);
    url.searchParams.set("cat", cat);
    url.searchParams.set("page", "1");
    router.push(url.pathname + url.search);
  };

  return (
    <div className="sticky top-0 z-50 backdrop-blur-xl bg-[#0a0a0a]/80 border-b border-white/5 py-4 mb-16">
      <div className="container mx-auto px-6 overflow-x-auto no-scrollbar">
        <div className="flex gap-2 min-w-max justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`px-6 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider transition-all duration-300 border ${
                selected === cat
                  ? `${activeColorClass} text-white shadow-lg`
                  : "bg-zinc-900/50 border-white/5 text-zinc-500 hover:text-zinc-300 hover:border-white/10"
              }`}
              onClick={() => handleSelect(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function Pagination({ page }: { page: number }) {
  const router = useRouter();
  
  const handlePageChange = (newPage: number) => {
    const url = new URL(window.location.href);
    url.searchParams.set("page", String(newPage));
    router.push(url.pathname + url.search);
  };

  return (
    <div className="flex justify-center mt-24 gap-6 items-center">
      <button
        className="group flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-zinc-900/50 hover:bg-white text-zinc-400 hover:text-black transition-all disabled:opacity-30 disabled:hover:bg-zinc-900 disabled:hover:text-zinc-400"
        onClick={() => handlePageChange(Math.max(1, page - 1))}
        disabled={page === 1}
      >
        <span className="font-black text-xs uppercase tracking-widest">
          Previous
        </span>
      </button>
      <div className="flex items-center justify-center w-12 h-12 rounded-full border border-white/10 bg-white/5 font-black text-sm">
        {page}
      </div>
      <button
        className="group flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 bg-zinc-900/50 hover:bg-white text-zinc-400 hover:text-black transition-all"
        onClick={() => handlePageChange(page + 1)}
      >
        <span className="font-black text-xs uppercase tracking-widest">
          Next Page
        </span>
      </button>
    </div>
  );
}
