"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a] text-white px-6 text-center">
      <h1 className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-800">
        404
      </h1>
      <h2 className="text-2xl font-bold uppercase tracking-widest mt-4">
        Page Not Found
      </h2>
      <p className="text-zinc-400 mt-2 max-w-md">
        The scene you are looking for has been cut from the final edit.
      </p>
      <Link
        href="/"
        className="mt-8 flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-bold hover:bg-zinc-200 transition-colors"
      >
        <ArrowLeft size={16} />
        Return Home
      </Link>
    </div>
  );
}
