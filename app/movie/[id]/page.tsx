"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Star } from "lucide-react";

export default function MovieDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [movie, setMovie] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchMovie() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/movie/${params.id}`);
        if (!res.ok) throw new Error("Failed to fetch movie");
        const data = await res.json();
        setMovie(data);
      } catch (err: any) {
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    }
    if (params.id) fetchMovie();
  }, [params.id]);

  if (loading)
    return (
      <div className="text-center py-20 text-orange-500 font-black text-xl">
        Loading...
      </div>
    );
  if (error)
    return (
      <div className="text-center py-20 text-red-500 font-black text-xl">
        {error}
      </div>
    );
  if (!movie) return null;

  const img = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : movie.img ||
      "https://images.unsplash.com/photo-1616530940355-351fabd9524b";

  // Example server links (replace with real links as needed)
  const servers = [
    { name: "Server 1", url: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    { name: "Server 2", url: "https://player.vimeo.com/video/76979871" },
    {
      name: "Server 3",
      url: "https://www.dailymotion.com/embed/video/x7vo5m1",
    },
  ];
  const [currentServer, setCurrentServer] = useState(servers[0].url);

  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans px-4 md:px-16 py-10">
      <button
        className="mb-8 flex items-center gap-2 text-orange-500 hover:text-white transition-all"
        onClick={() => router.back()}
      >
        <ArrowLeft /> Back
      </button>
      <div className="flex flex-col md:flex-row gap-10 items-start">
        <img
          src={img}
          alt={movie.title || movie.name}
          className="w-full max-w-xs rounded-2xl shadow-lg object-cover"
        />
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl md:text-5xl font-black italic uppercase leading-tight">
            {movie.title || movie.name}
          </h1>
          <div className="flex items-center gap-4 text-orange-500 font-black text-lg">
            <Star className="fill-orange-500 text-orange-500" />
            <span>{movie.vote_average || movie.rating || "N/A"}</span>
            <span className="text-zinc-400 text-sm">
              {movie.release_date || movie.year}
            </span>
          </div>
          <p className="text-lg text-zinc-300 max-w-2xl">
            {movie.overview || movie.description}
          </p>
          {movie.genre_ids && (
            <div className="flex flex-wrap gap-2 mt-4">
              {movie.genre_ids.map((g: any, i: number) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-zinc-800 rounded-full text-xs font-black uppercase tracking-widest text-orange-400"
                >
                  {g}
                </span>
              ))}
            </div>
          )}

          {/* Server Buttons */}
          <div className="flex gap-4 mt-8">
            {servers.map((server, idx) => (
              <button
                key={server.name}
                className={`px-6 py-2 rounded-full font-black text-xs uppercase border transition-all ${
                  currentServer === server.url
                    ? "bg-orange-600 border-orange-600 text-white"
                    : "bg-zinc-900 border-zinc-700 text-orange-400 hover:bg-orange-600 hover:text-white"
                }`}
                onClick={() => setCurrentServer(server.url)}
              >
                {server.name}
              </button>
            ))}
          </div>

          {/* Video Iframe */}
          <div className="w-full aspect-video mt-6 rounded-2xl overflow-hidden border border-zinc-800 shadow-lg">
            <iframe
              src={currentServer}
              title="Movie Player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
