import React from "react";
import Link from "next/link";
import { Play } from "lucide-react";

export interface Livestream {
  id: number;
  title: string;
  cat: string;
  rating: string;
  img: string;
}

import Image from "next/image";

// ... existing imports

export default function LivestreamGrid({
  livestreams,
}: {
  livestreams: Livestream[];
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-32 gap-x-12">
      {livestreams.map((item, idx) => (
        <Link
          key={item.id}
          href={`/livestream/${item.id}`}
          className={`group relative cursor-pointer ${
            idx % 2 !== 0 ? "md:translate-y-24" : ""
          }`}
          prefetch={false}
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-900">
            <Image
              src={`${item.img}?auto=format&fit=crop&q=80&w=800`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
              alt={item.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            {/* Info Overlay */}
            <div className="absolute top-6 left-6 right-6 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded border border-white/10 flex items-center gap-2">
                <span className="text-[10px] font-black text-orange-500">
                  ★
                </span>
                <span className="text-[10px] font-black">{item.rating}</span>
              </div>
              <button className="bg-white p-3 rounded-full text-black">
                <Play size={12} fill="currentColor" />
              </button>
            </div>
            <div className="absolute bottom-8 left-8 right-8">
              <p className="text-[10px] font-black uppercase tracking-widest text-orange-500 mb-2">
                {item.cat}
              </p>
              <h3 className="text-3xl font-black italic uppercase leading-none tracking-tighter">
                {item.title}
              </h3>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
