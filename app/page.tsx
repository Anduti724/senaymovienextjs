"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import MovieGrid from "./movie/MovieGrid";
import SeriesGrid from "./series/MovieGrid";
import SeasonalEffects from "./components/SeasonalEffects";
import {
  Zap,
  Search,
  Sparkles,
  ArrowDown,
  ArrowUpRight,
  X,
  Loader2,
  Menu,
  Globe,
  Film,
  Tv,
  Radio
} from "lucide-react";

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [aiThinking, setAiThinking] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiResults, setAiResults] = useState<any[] | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCat, setSelectedCat] = useState("movie");
  const [page, setPage] = useState(1);

  useEffect(() => {
    async function fetchContent() {
      setLoading(true);
      setError(null);
      try {
        let endpoint = "/api/movie";
        if (selectedCat === "series") endpoint = "/api/series";
        else if (selectedCat === "livestream") endpoint = "/api/livestream";
        let url = `${endpoint}?page=${page}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Failed to fetch content");
        const data = await res.json();
        setMovies(Array.isArray(data) ? data : []);
      } catch (err: any) {
        setError(err.message || "Unknown error");
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, [page, selectedCat]);

  const router = useRouter();

  const [searchMode, setSearchMode] = useState<"ai" | "standard">("ai");
  const [verifyingId, setVerifyingId] = useState<string | null>(null);

  const handleAiResultClick = async (item: any) => {
    if (verifyingId) return;
    
    // Skip verification for Standard Mode results
    if (item.verified) {
        router.push(`/${item.type || 'movie'}/${item.id}`);
        return;
    }

    setVerifyingId(item.id || item.title); // Lock UI

    try {
        const query = item.title || item.name;
        // 1. Try to find the exact match
        const res = await fetch(`/api/movies/search/${encodeURIComponent(query)}`);
        const searchData = await res.json();
        
        let targetId = item.id;
        let targetType = item.type || 'movie';

        if (Array.isArray(searchData.results) && searchData.results.length > 0) {
            // Find the best match by comparing YEAR
            let bestMatch = searchData.results[0]; // Default to first result
            
            if (item.year) {
                const yearMatch = searchData.results.find((result: any) => {
                    const releaseDate = result.release_date || result.first_air_date;
                    if (!releaseDate) return false;
                    return releaseDate.startsWith(String(item.year));
                });
                
                if (yearMatch) {
                   bestMatch = yearMatch;
                }
            }

            if (bestMatch) {
                targetId = bestMatch.id;
                targetType = bestMatch.media_type || targetType;
            }
        }
        
        // 2. Navigate
        router.push(`/${targetType==='movie'?'movie':'series'}/${targetId}`);
        
    } catch (e) {
        console.error("Verification failed, falling back to original ID", e);
        // Fallback
        router.push(`/${item.type || 'movie'}/${item.id}`);
    } finally {
        setVerifyingId(null);
    }
  };
  
  const categories = [
      { id: 'movie', label: 'Movies', icon: Film },
      { id: 'series', label: 'Series', icon: Tv },
      { id: 'livestream', label: 'Live', icon: Radio },
  ];

  const [heroIndex, setHeroIndex] = useState(0);

  // Auto-rotate hero background
  useEffect(() => {
    if (movies.length === 0) return;
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % movies.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [movies]);

  const currentHero = movies[heroIndex] || {};
  const heroImage = currentHero.backdrop_path 
    ? `https://image.tmdb.org/t/p/original${currentHero.backdrop_path}`
    : currentHero.img || "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=2000";

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-orange-500/30 overflow-x-hidden">
      {/* 1. NEURAL COMMAND (Floating Search) */}
      <div
        className={`fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] ${
          isScrolled ? "w-[60px] overflow-hidden rounded-full hover:w-[400px]" : "w-[90%] max-w-xl"
        }`}
      >
        <div
          onClick={() => setSearchOpen(true)}
          className={`group relative flex items-center bg-zinc-900/60 backdrop-blur-3xl border border-white/10 ${isScrolled ? "rounded-full p-2 justify-center" : "rounded-2xl p-2.5"} cursor-pointer hover:border-orange-500/50 hover:bg-zinc-900/80 transition-all duration-300 shadow-2xl shadow-black/50`}
        >
          <div className={`bg-orange-600 rounded-full flex items-center justify-center shadow-lg shadow-orange-600/20 text-white transition-all ${isScrolled ? "w-10 h-10 p-0" : "w-10 h-10 p-2.5"}`}>
            <Search
              size={18}
              className={`${isScrolled ? "" : "group-hover:scale-110"} transition-transform`}
            />
          </div>
          
           <div className={`ml-4 flex flex-col items-start transition-opacity duration-300 ${isScrolled ? "opacity-0 group-hover:opacity-100 hidden group-hover:flex whitespace-nowrap" : "opacity-100"}`}>
                <span className="text-xs font-bold text-white leading-none mb-0.5">Quick Search</span>
                <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider">
search for movie or series with ai
                </span>
           </div>

          {!isScrolled && (
            <Sparkles
              size={16}
              className="absolute right-4 text-orange-500 animate-pulse"
            />
          )}
        </div>
      </div>

      {/* 2. HERO: PERSPECTIVE SECTION */}
      <section className="relative h-[100vh] w-full flex items-center justify-center overflow-hidden">
        {/* Dynamic Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/40 via-[#0a0a0a]/80 to-[#0a0a0a] z-10" />
           <div className="absolute inset-0 bg-orange-500/5 mix-blend-overlay z-10" />
           
           {/* Image Transition Wrapper */}
          <div key={heroIndex} className="absolute inset-0 animate-in fade-in duration-1000">
             <img
                src={heroImage}
                className="w-full h-full object-cover scale-105 animate-pulse-slow"
                style={{ animationDuration: "35s" }}
                alt="Hero"
            />
          </div>
        </div>

        <div className="relative z-20 text-center space-y-10 px-6 max-w-5xl mx-auto">
       
          
          <h1 className="text-[13vw] md:text-[10vw] font-black leading-[0.8] tracking-[-0.08em] uppercase italic animate-in zoom-in-50 duration-1000 delay-100 p-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-500">SMOVIES</span>
            <br />
            <span
              className="text-transparent relative"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.8)" }}
            >
              STUDIO
              <span className="absolute -top-4 -right-8 text-2xl md:text-4xl text-orange-500 font-normal tracking-normal not-italic animate-bounce">.</span>
            </span>
          </h1>
          
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 pt-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <button 
                onClick={() => router.push('/movie')}
                className="flex items-center gap-3 bg-white text-black px-6 md:px-8 py-4 rounded-full font-black text-xs hover:bg-orange-500 hover:text-white transition-all group shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_-5px_rgba(249,115,22,0.5)]"
            >
               <span className="tracking-widest uppercase">Browse Movies</span>
               <ArrowUpRight
                size={16}
                className="group-hover:rotate-45 transition-transform duration-300"
              />
            </button>
            
             <button 
                onClick={() => router.push('/series')}
                className="flex items-center gap-3 bg-zinc-900 border border-white/10 text-white px-6 md:px-8 py-4 rounded-full font-black text-xs hover:bg-white hover:text-black transition-all group"
            >
               <span className="tracking-widest uppercase">Browse Series</span>
               <ArrowUpRight
                size={16}
                className="group-hover:rotate-45 transition-transform duration-300"
              />
            </button>
           
          </div>
        </div>
        
         <div className="absolute bottom-10 left-0 right-0 flex justify-center animate-bounce-slow opacity-50">
             <ArrowDown className="text-white w-6 h-6" />
         </div>

        {/* Side Branding - Vertical */}
        <div className="absolute left-8 bottom-32 hidden xl:flex flex-col gap-4 items-center">
             <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-zinc-500 to-transparent"></div>
             <p className="rotate-180 text-[10px] font-black tracking-[0.8em] text-zinc-600 uppercase [writing-mode:vertical-lr] hover:text-orange-500 transition-colors cursor-default">
            ESTABLISHED 2022
             </p>
             <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-zinc-500 to-transparent"></div>
        </div>
        
       
      </section>

      {/* 3. SCROLLABLE CONTENT */}
      <main className="relative z-30 px-4 md:px-12 lg:px-24 pb-40 -mt-20">
        
        {/* Category Trigger Pills */}
        <div className="flex justify-center mb-16 relative z-40">
           <div className="bg-black/40 backdrop-blur-xl border border-white/5 p-1.5 rounded-full flex items-center gap-1 shadow-2xl">
              {categories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <button
                        key={cat.id}
                        onClick={() => {
                            setSelectedCat(cat.id);
                            setPage(1);
                        }}
                        className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                            selectedCat === cat.id
                            ? "bg-zinc-100 text-black shadow-lg"
                            : "text-zinc-500 hover:text-white hover:bg-white/5"
                        }`}
                    >
                        <Icon className={`w-3 h-3 ${selectedCat === cat.id ? "text-orange-600" : ""}`} />
                        {cat.label}
                    </button>
              )})}
           </div>
        </div>

        {loading ? (
             <div className="flex flex-col justify-center items-center py-40 gap-4">
                 <div className="relative">
                    <div className="w-16 h-16 border-4 border-zinc-800 border-t-orange-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <Zap className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse" />
                    </div>
                 </div>
                 <span className="text-zinc-500 font-bold tracking-widest text-xs uppercase animate-pulse">Fetching Content...</span>
            </div>
        ) : error ? (
            <div className="flex justify-center items-center py-40 w-full">
                <div className="bg-red-500/10 border border-red-500/20 px-8 py-6 rounded-2xl flex items-center gap-4 text-red-500">
                    <X className="w-6 h-6" />
                    <span className="text-lg font-bold">{error}</span>
                </div>
            </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-12 duration-700">
            {selectedCat === "movie" ? <MovieGrid movies={movies} /> : <SeriesGrid series={movies} />}
          </div>
        )}
        
         {/* Pagination Load More (Simplified for Home) */}
         
      </main>

      {/* 4. AI SEARCH OVERLAY */}
      {searchOpen && (
        <div className="fixed inset-0 z-[200] flex flex-col items-center justify-center p-6 bg-black/95 backdrop-blur-3xl animate-in fade-in duration-300">
          <button
            onClick={() => setSearchOpen(false)}
            className="absolute top-10 right-10 p-4 hover:bg-white/10 rounded-full transition-all group"
          >
            <X size={32} className="text-zinc-500 group-hover:text-white transition-colors" />
          </button>

          <div className="w-full max-w-4xl space-y-12">
            <div className="flex flex-col items-center gap-4 text-orange-500 justify-center">
               <div className="flex items-center gap-2 bg-zinc-900 border border-white/10 p-1 rounded-full mb-4">
                  <button 
                    onClick={() => { setSearchMode("standard"); setAiResults(null); }}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${searchMode === "standard" ? "bg-white text-black" : "text-zinc-500 hover:text-zinc-300"}`}
                  >
                    Standard
                  </button>
                  <button 
                    onClick={() => { setSearchMode("ai"); setAiResults(null); }}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${searchMode === "ai" ? "bg-orange-600 text-white shadow-lg shadow-orange-600/20" : "text-zinc-500 hover:text-zinc-300"}`}
                  >
                    <Sparkles size={12} />
                    Neural AI
                  </button>
               </div>
               
               {searchMode === 'ai' ? (
                  <span className="text-[10px] font-black tracking-[0.5em] uppercase text-center text-zinc-500 animate-in fade-in">
                    Neural <span className="text-orange-500">Engine</span> Active
                  </span>
               ) : (
                   <span className="text-[10px] font-black tracking-[0.5em] uppercase text-center text-zinc-500 animate-in fade-in">
                    Global <span className="text-white">Database</span> Search
                  </span>
               )}
            </div>
            
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setAiThinking(true);
                setAiResults(null);
                setAiError(null);
                try {
                  if (searchMode === 'ai') {
                      // AI SEARCH
                      const res = await fetch("/api/ai-search", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ prompt: aiPrompt }),
                      });
                      const data = await res.json();
                      if (!res.ok) throw new Error(data.message || "AI error");
                      setAiResults(Array.isArray(data) ? data : [data]);
                  } else {
                      // STANDARD SEARCH
                      const res = await fetch(`/api/movies/search/${encodeURIComponent(aiPrompt)}`);
                      const data = await res.json();
                      if (!res.ok) throw new Error(data.message || "Search error");
                      
                      // Normalize standard results to match AI result structure
                      const normalized = (data.results || []).map((item: any) => ({
                          id: item.id,
                          title: item.title || item.name,
                          type: item.media_type || 'movie',
                          year: (item.release_date || item.first_air_date || '').split('-')[0],
                          poster_path: item.poster_path,
                          verified: true // Tag as verified to skip re-check
                      }));
                      
                      setAiResults(normalized);
                  }
                } catch (err: any) {
                  setAiError(err.message || "Unknown error");
                } finally {
                  setAiThinking(false);
                }
              }}
              className="w-full relative max-w-3xl mx-auto group"
            >
              <div className="relative flex items-center bg-white/5 backdrop-blur-3xl border border-white/10 rounded-2xl p-4 transition-all duration-500 hover:border-orange-500/50 hover:bg-white/10 hover:shadow-[0_0_50px_-10px_rgba(249,115,22,0.1)] focus-within:border-orange-500 focus-within:ring-1 focus-within:ring-orange-500/50 focus-within:shadow-[0_0_80px_-20px_rgba(249,115,22,0.3)]">
                  <div className="p-3 bg-white/5 rounded-xl mr-4 text-zinc-300 group-focus-within:text-orange-500 group-focus-within:bg-orange-500/10 transition-colors">
                      <Sparkles size={24} />
                  </div>
                  <input
                    autoFocus
                    className="w-full bg-transparent text-xl md:text-3xl font-bold text-white placeholder:text-zinc-500 outline-none selection:bg-orange-500/30"
                    placeholder={searchMode === 'ai' ? "Describe your perfect movie mood..." : "Search by title (e.g. Inception)..."}
                    value={aiPrompt}
                    onChange={(e) => setAiPrompt(e.target.value)}
                  />
                  <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-lg border border-white/5 text-[10px] font-bold text-zinc-400 uppercase tracking-wider group-focus-within:border-orange-500/30 group-focus-within:text-orange-500 transition-all">
                      <span>Enter</span>
                      <ArrowUpRight size={12} />
                  </div>
              </div>
              
              {/* Quick Prompts */}
              {!aiResults && !aiThinking && (
                  <div className="flex flex-wrap justify-center gap-3 mt-8 opacity-50 focus-within:opacity-100 transition-opacity duration-500">
                      {["90s Action", "Sad Romance", "Cyberpunk Anime", "Mind Bending"].map(tag => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setAiPrompt(tag)}
                            className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-full text-xs font-medium text-zinc-400 hover:text-white transition-all hover:border-white/20"
                          >
                              {tag}
                          </button>
                      ))}
                  </div>
              )}
            </form>

            {aiThinking && (
              <div className="flex flex-col items-center gap-4 animate-in fade-in duration-500">
                <Loader2 className="animate-spin text-orange-600" size={32} />
                <p className="text-[10px] font-black tracking-widest text-zinc-500 uppercase animate-pulse">
                  Processing Request...
                </p>
              </div>
            )}
            
            {aiError && (
              <div className="flex flex-col items-center gap-4 text-red-500 font-bold text-lg mt-8 bg-red-500/5 px-6 py-4 rounded-xl border border-red-500/10">
                {aiError}
              </div>
            )}
            
            {aiResults && (
              <div className="mt-8 w-full max-w-3xl mx-auto bg-zinc-900/50 backdrop-blur-md rounded-2xl p-8 border border-white/5 animate-in slide-in-from-bottom-8 max-h-[50vh] overflow-y-auto scrollbar-thin scrollbar-thumb-orange-500/20 scrollbar-track-transparent">
                <h3 className="text-sm font-black uppercase tracking-widest mb-6 text-zinc-500 flex items-center gap-2">
                   <Zap className="w-4 h-4 text-orange-500" />
                   AI Recommendations
                </h3>
                <div className="grid grid-cols-1 gap-3">
                  {aiResults.map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => handleAiResultClick(item)}
                      className="group flex items-center justify-between p-4 rounded-xl hover:bg-white/5 border border-transparent hover:border-white/5 transition-all cursor-pointer relative overflow-hidden"
                    >
                      {/* Loading Overlay */}
                      {verifyingId === (item.id || item.title) && (
                          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-10">
                              <Loader2 className="animate-spin text-orange-500" />
                              <span className="ml-3 text-xs font-bold uppercase tracking-widest text-white">Verifying...</span>
                          </div>
                      )}

                      <div className="flex items-center gap-4">
                           <div className="w-10 h-14 bg-zinc-800 rounded overflow-hidden flex-shrink-0">
                                {item.poster_path ? (
                                    <img src={`https://image.tmdb.org/t/p/w200${item.poster_path}`} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-zinc-600 font-bold text-xs">?</div>
                                )}
                           </div>
                           <div>
                                <span className="font-bold text-white text-lg block group-hover:text-orange-500 transition-colors">
                                    {item.title || item.name}
                                </span>
                                <div className="flex items-center gap-2 text-xs text-zinc-500 uppercase tracking-wider font-medium">
                                    <span>{item.type || 'Movie'}</span>
                                    <span>•</span>
                                    <span>{item.year || 'N/A'}</span>
                                </div>
                          </div>
                      </div>
                      <ArrowUpRight className="text-zinc-600 group-hover:text-orange-500 group-hover:rotate-45 transition-all" size={20} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. FOOTER */}
      <footer className="bg-[#050505] py-24 md:py-40 px-6 border-t border-white/5 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-white/5 to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-white/5 to-transparent"></div>
        
        <div className="container mx-auto max-w-6xl relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center shadow-lg shadow-orange-600/20">
                   <Zap className="text-white fill-white w-5 h-5" />
              </div>
              <span className="text-3xl font-black italic uppercase tracking-tighter">
           SMovies
              </span>
            </div>
            <p className="text-3xl md:text-5xl font-light italic leading-tight text-zinc-600 max-w-xl">
              Your <span className="text-white font-bold not-italic">Number One</span> Movie Site.
            </p>
          </div>
            <SeasonalEffects />
          <div className="flex flex-col justify-end items-start lg:items-end gap-12">
            <div className="flex flex-wrap gap-8 md:gap-12 text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400">
              {['Telegram', 'Instagram', 'Contact', 'DMCA'].map(link => (
                  <a key={link} href="#" className="hover:text-orange-500 transition-all hover:underline decoration-orange-500 underline-offset-8">
                    {link}
                  </a>
              ))}
            </div>
            <p className="text-[9px] font-extrabold tracking-[0.5em] text-zinc-800 uppercase">
              © 2025 SMOVIES STUDIO Global Ent.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
