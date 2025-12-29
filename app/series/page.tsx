import React from "react";
import SeriesGrid, { Series } from "./MovieGrid";
import { tmdbGet } from "../../lib/tmdb";
import { seriesCategoryToEndpoint } from "../../lib/config";
import DynamicHero from "../components/DynamicHero";
import { CategoryFilter, Pagination } from "../components/PageControls";

import { Metadata } from "next";

const categories = ["All", "Drama", "Comedy", "Sci-Fi", "Documentary"];

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; cat?: string }>;
}): Promise<Metadata> {
  const resolvedParams = await searchParams;
  const page = resolvedParams?.page || "1";
  const cat = resolvedParams?.cat || "All";

  return {
    title: `${cat === "All" ? "TV Series" : `${cat} Series`} - Page ${page} | SMOVIES STUDIO`,
    description: `Binge-watch top rated ${cat} TV shows and series. Discover your next obsession on SMOVIES STUDIO.`,
    openGraph: {
      title: `${cat} Series | SMOVIES STUDIO`,
      description: `Stream the best ${cat} TV series in 4K.`,
    },
  };
}

async function getSeries(page: number, cat: string) {
  const endpoint = seriesCategoryToEndpoint[cat] || seriesCategoryToEndpoint["All"];
  const url = endpoint.includes("?")
    ? `${endpoint}&language=en-US&page=${page}`
    : `${endpoint}?language=en-US&page=${page}`;
  
  try {
    const data = await tmdbGet(url);
    return data.results || [];
  } catch (e) {
    console.error("Failed to fetch series", e);
    return [];
  }
}

export default async function SeriesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; cat?: string }>;
}) {
  const resolvedParams = await searchParams;
  const page = Number(resolvedParams?.page) || 1;
  const cat = resolvedParams?.cat || "All";
  const series = await getSeries(page, cat);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-indigo-500/30 overflow-x-hidden">
      <DynamicHero 
        items={series} 
        title="Series" 
        subtitle="Discover your next obsession. From gritty dramas to mind-bending sci-fi, stream the world's best episodic content."
        type="series"
      />

      <CategoryFilter 
        categories={categories} 
        selected={cat} 
        activeColorClass="bg-indigo-600 border-indigo-500 shadow-indigo-900/50"
      />

      <main className="relative z-30 px-6 md:px-12 lg:px-24 pb-40 container mx-auto">
        {series.length > 0 ? (
           <SeriesGrid series={series} />
        ) : (
            <div className="flex justify-center items-center py-40 text-red-500 text-xl font-bold bg-red-500/5 rounded-2xl border border-red-500/10">
             No series found or error loading content.
          </div>
        )}
       
        <Pagination page={page} />
      </main>
    </div>
  );
}
