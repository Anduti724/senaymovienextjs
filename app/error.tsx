"use client";

import { useEffect } from "react";
import { ArrowLeft, RefreshCw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a] text-white px-6 text-center">
      <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mb-6 border border-red-500/20">
        <span className="text-2xl">⚠️</span>
      </div>
      <h2 className="text-2xl font-bold uppercase tracking-widest">
        Something went wrong!
      </h2>
      <p className="text-zinc-400 mt-2 max-w-md mb-8">
        We encountered a technical difficulty. Please try again.
      </p>
      <div className="flex gap-4">
        <button
          onClick={
            // Attempt to recover by trying to re-render the segment
            () => reset()
          }
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-orange-600 text-white font-bold hover:bg-orange-700 transition-colors"
        >
          <RefreshCw size={16} />
          Try Again
        </button>
        <button
          onClick={() => (window.location.href = "/")}
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-zinc-800 text-white font-bold hover:bg-zinc-700 transition-colors"
        >
          <ArrowLeft size={16} />
          Go Home
        </button>
      </div>
    </div>
  );
}
