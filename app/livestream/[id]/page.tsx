"use client";
import React, { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Radio, Podcast, Share2, MessageCircle } from "lucide-react";

export default function LivestreamDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;

  // Mock data simulation - in a real app, you'd fetch based on ID
  const title = `Live Stream Channel ${id}`;
  const category = "Live Event";
  
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-red-600/30 overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/90 to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?q=80&w=2000"
          alt="Live Backdrop"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <button
          className="absolute top-8 left-8 z-50 group flex items-center gap-2 text-zinc-300 hover:text-white transition-all duration-300 backdrop-blur-md bg-white/5 px-4 py-2 rounded-full border border-white/5 hover:border-white/20"
          onClick={() => router.back()}
        >
           <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
           <span className="font-medium text-sm">Return to Lobby</span>
      </button>

      <div className="relative z-20 container mx-auto px-4 md:px-8 py-6">

        <div className="max-w-6xl mx-auto space-y-6">
           <div className="flex items-center justify-between">
               <div className="space-y-1">
                   <div className="flex items-center gap-2">
                       <span className="animate-pulse relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                        <span className="text-red-500 font-black tracking-widest uppercase text-xs">LIVE NOW</span>
                   </div>
                   <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tight">{title}</h1>
               </div>
               
               <div className="hidden md:flex gap-3">
                   <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all border border-white/5">
                       <Share2 className="w-5 h-5" />
                   </button>
                    <button className="p-3 rounded-full bg-white/5 hover:bg-white/10 transition-all border border-white/5">
                       <MessageCircle className="w-5 h-5" />
                   </button>
               </div>
           </div>

           {/* Live Player Container */}
           <div className="w-full aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10 relative">
               {/* Embed Placeholder: Using NASA TV or similar free permanent live for demo */}
                <iframe 
                    className="w-full h-full"
                    src="https://www.youtube.com/embed/jPTD2gnZFUw?autoplay=1&mute=1" 
                    title="Live Stream" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                    allowFullScreen>
                </iframe>
                
                <div className="absolute top-6 left-6 flex items-center gap-3">
                     <div className="bg-red-600/90 backdrop-blur-md px-3 py-1 rounded-md text-white text-[10px] font-black uppercase tracking-wider shadow-lg">
                         Live
                     </div>
                     <div className="bg-black/60 backdrop-blur-md px-3 py-1 rounded-md text-white text-[10px] font-bold flex items-center gap-2 border border-white/5">
                         <Radio className="w-3 h-3" />
                         12.4k Watching
                     </div>
                </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               <div className="lg:col-span-2 space-y-4">
                   <h2 className="text-xl font-bold text-white">About this Stream</h2>
                   <p className="text-zinc-400 leading-relaxed font-light">
                       Welcome to the official stream. You are watching a high-definition broadcast. 
                       Please respect the community guidelines in the chat. StreamStudio provides this content for educational and entertainment purposes.
                   </p>
                   <div className="flex gap-2 pt-4">
                       <span className="px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-xs text-zinc-500 font-mono">1080p 60FPS</span>
                       <span className="px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-xs text-zinc-500 font-mono">H.264</span>
                       <span className="px-3 py-1 rounded-full bg-zinc-900 border border-white/10 text-xs text-zinc-500 font-mono">AAC 192k</span>
                   </div>
               </div>
               
               <div className="bg-zinc-900/30 rounded-2xl p-6 border border-white/5">
                   <h3 className="text-sm font-bold uppercase text-zinc-500 mb-4 tracking-widest">Up Next</h3>
                   <div className="space-y-4">
                       {[1,2,3].map(i => (
                           <div key={i} className="flex gap-4 items-center group cursor-pointer opacity-60 hover:opacity-100 transition-opacity">
                               <div className="w-16 h-10 bg-zinc-800 rounded-lg overflow-hidden relative">
                                    <div className="absolute inset-0 bg-white/10 group-hover:bg-transparent transition-all"></div>
                               </div>
                               <div>
                                   <p className="font-bold text-sm leading-tight text-white mb-1">Upcoming Program {i}</p>
                                   <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Starting in {i * 15}m</p>
                               </div>
                           </div>
                       ))}
                   </div>
               </div>
           </div>
        </div>
      </div>
    </div>
  );
}
