"use client";
import React, { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Star, Calendar, Play, Layers, Tv } from "lucide-react";

export default function SeriesDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [series, setSeries] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [server, setServer] = useState(0);
  const [season, setSeason] = useState(1);
  const [episode, setEpisode] = useState(1);

  // Video Servers Configuration
  const allServers = [
    {
      name: 'Server 1 (Vidsrc.xyz)',
      url: `https://vidsrc.xyz/embed/tv/${params.id}/${season}/${episode}`,
    },
    {
      name: 'Server 2 (Vidsrc.to)',
      url: `https://vidsrc.to/embed/tv/${params.id}/${season}/${episode}`,
    },
    {
      name: 'Server 3 (Embed.su)',
      url: `https://embed.su/embed/tv/${params.id}/${season}/${episode}`,
    },
    {
      name: 'Server 4 (Vidsrc.net)',
      url: `https://vidsrc.net/embed/tv?tmdb=${params.id}&season=${season}&episode=${episode}&autoPlay=true`,
    },
    {
      name: 'Server 5 (Club)',
      url: `https://moviesapi.club/tv/${params.id}-${season}-${episode}?autoPlay=true`,
    },
    {
      name: 'Server 6 (Vidsrc.cc)',
      url: `https://vidsrc.cc/v2/embed/tv/${params.id}/${season}/${episode}?autoPlay=true`
    },
    {
      name: 'Server 7 (Vidsrc.in)',
      url: `https://vidsrc.in/embed/tv/${params.id}/${season}/${episode}?autoPlay=true`
    }
  ];

  useEffect(() => {
    async function fetchSeries() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/tv/detail/${params.id}`);
        if (!res.ok) throw new Error("Failed to fetch series");
        const data = await res.json();
        setSeries(data);
      } catch (err: any) {
        setError(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    }
    if (params.id) fetchSeries();
  }, [params.id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-600"></div>
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-red-500 font-bold text-xl">
        {error}
      </div>
    );
  if (!series) return null;

  const img = series.poster_path
    ? `https://image.tmdb.org/t/p/w500${series.poster_path}`
    : series.img ||
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca";

  const backdrop = series.backdrop_path
    ? `https://image.tmdb.org/t/p/original${series.backdrop_path}`
    : img;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-orange-500/30 overflow-x-hidden">
      {/* Cinematic Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/85 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/70 to-transparent z-10" />
        <img
          src={backdrop}
          alt="Backdrop"
          className="w-full h-full object-cover opacity-60 scale-105 animate-pulse-slow ml-10"
          style={{ animationDuration: "30s" }}
        />
      </div>

      <button
          className="absolute top-8 left-8 z-50 group flex items-center gap-2 text-zinc-300 hover:text-white transition-all duration-300 backdrop-blur-md bg-white/5 px-4 py-2 rounded-full border border-white/5 hover:border-white/20"
          onClick={() => router.back()}
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> 
          <span className="font-medium text-sm">Back</span>
      </button>

      <div className="relative z-20 container mx-auto px-4 md:px-8 py-6 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-10 lg:gap-16 items-start">
          {/* Left Column: Poster */}
          <div className="hidden lg:block relative group perspective-1000 animate-in slide-in-from-bottom-8 fade-in duration-700">
             <div className="absolute -inset-2 bg-gradient-to-tr from-orange-600 to-indigo-600 rounded-2xl blur-lg opacity-30 group-hover:opacity-50 transition duration-500"></div>
            <img
              src={img}
              alt={series.name || series.original_name}
              className="relative w-full rounded-xl shadow-2xl ring-1 ring-white/10 object-cover transform transition duration-500 group-hover:scale-[1.02]"
            />
          </div>

          {/* Right Column: Content */}
          <div className="space-y-8 animate-in slide-in-from-bottom-12 fade-in duration-700 delay-100">
            <div className="space-y-6">
              
              <div className="flex items-center gap-3 mb-2">
                 <Tv className="text-orange-500 w-5 h-5" />
                 <span className="text-sm font-black tracking-widest uppercase text-orange-500">Series</span>
              </div>

              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-zinc-400">
                {series.name || series.original_name}
              </h1>
              
              <div className="flex flex-wrap items-center gap-6 text-zinc-300 text-sm md:text-base font-medium">
                <div className="flex items-center gap-2 text-orange-400 bg-orange-500/10 px-3 py-1 rounded-lg border border-orange-500/20">
                  <Star className="fill-orange-500 w-4 h-4" />
                  <span className="font-bold">{Number(series.vote_average || 0).toFixed(1)}</span>
                </div>
                
                <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-zinc-500" />
                    <span>{series.first_air_date?.split("-")[0] || "N/A"}</span>
                </div>

                {series.number_of_seasons && (
                    <div className="flex items-center gap-2">
                        <Layers className="w-4 h-4 text-zinc-500" />
                        <span>{series.number_of_seasons} Seasons</span>
                    </div>
                )}
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2">
                {(series.genres || []).map((g: any) => (
                  <span
                    key={g.id}
                    className="px-3 py-1 bg-white/5 backdrop-blur-sm border border-white/10 rounded-md text-xs font-semibold text-zinc-300 tracking-wide"
                  >
                    {g.name}
                  </span>
                ))}
              </div>

              <p className="text-base md:text-lg text-zinc-400 leading-relaxed max-w-4xl font-light">
                {series.overview}
              </p>
            </div>

            {/* Controls: Season & Episode */}
            <div className="grid grid-cols-2 sm:flex gap-4 p-4 bg-white/5 rounded-xl border border-white/5 backdrop-blur-sm w-fit">
               <div className="space-y-1">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Season</label>
                   <div className="relative">
                       <input 
                         type="number" 
                         min="1" 
                         max={series.number_of_seasons || 100}
                         value={season}
                         onChange={(e) => setSeason(Number(e.target.value))}
                         className="w-24 bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white font-bold outline-orange-500"
                       />
                   </div>
               </div>
               <div className="space-y-1">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 ml-1">Episode</label>
                   <div className="relative">
                       <input 
                         type="number" 
                         min="1" 
                         value={episode}
                         onChange={(e) => setEpisode(Number(e.target.value))}
                         className="w-24 bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white font-bold outline-orange-500"
                       />
                   </div>
               </div>
            </div>

            {/* Video Player Section */}
            <div className="space-y-6 pt-6 border-t border-white/5">
                <div className="flex items-center gap-2 mb-2">
                   <Play className="w-5 h-5 text-orange-500 fill-orange-500" />
                   <h3 className="text-xl font-bold text-white">Watch S{season}:E{episode}</h3>
               </div>

               <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10 relative group">
                <iframe
                  src={allServers[server].url}
                  className="w-full h-full relative z-10"
                  allowFullScreen
                  allow="autoplay; encrypted-media; gyroscope; picture-in-picture"
                />
              </div>
              
               <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                  <span className="text-sm font-medium text-zinc-500 uppercase tracking-widest">Select Server:</span>
                 <div className="flex flex-wrap gap-2">
                    {allServers.map((srv, index) => (
                      <button
                        key={index}
                        onClick={() => setServer(index)}
                        className={`px-4 py-2 rounded-lg text-xs font-bold transition-all duration-200 uppercase tracking-wide ${
                          server === index
                            ? "bg-orange-600 text-white shadow-lg shadow-orange-600/20 scale-105"
                            : "bg-zinc-800/50 text-zinc-400 hover:bg-zinc-800 hover:text-white border border-white/5 hover:border-white/10"
                        }`}
                      >
                        {srv.name}
                      </button>
                    ))}
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
