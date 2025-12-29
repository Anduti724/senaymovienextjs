import React from "react";
import MovieGrid, { Movie } from "./MovieGrid";
import { tmdbGet } from "../../lib/tmdb";
import { movieCategoryToEndpoint } from "../../lib/config";
import DynamicHero from "../components/DynamicHero";
import { CategoryFilter, Pagination } from "../components/PageControls";

import { Metadata } from "next";

const categories = [
  "All",
  "Action",
  "Drama",
  "Comedy",
  "Thriller",
  "Documentary",
];

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; cat?: string }>;
}): Promise<Metadata> {
  const resolvedParams = await searchParams;
  const page = resolvedParams?.page || "1";
  const cat = resolvedParams?.cat || "All";

  return {
    title: `${cat === "All" ? "Movies" : `${cat} Movies`} - Page ${page} | SMOVIES STUDIO`,
    description: `Stream the best ${cat} movies in 4K HDR. Browse our extensive collection of latest releases and timeless classics.`,
    openGraph: {
      title: `${cat} Movies | SMOVIES STUDIO`,
      description: `Watch the latest ${cat} movies online in high quality.`,
    },
  };
}

async function getMovies(page: number, cat: string) {
  const endpoint = movieCategoryToEndpoint[cat] || movieCategoryToEndpoint["All"];
  const url = endpoint.includes("?")
    ? `${endpoint}&language=en-US&page=${page}`
    : `${endpoint}?language=en-US&page=${page}`;
  
  try {
    const data = await tmdbGet(url);
    return data.results || [];
  } catch (e) {
    console.error("Failed to fetch movies", e);
    return [];
  }
}

export default async function MoviePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; cat?: string }>;
}) {
    const resolvedParams = await searchParams; // Await searchParams in Next.js 15+
  const page = Number(resolvedParams?.page) || 1;
  const cat = resolvedParams?.cat || "All";
  const movies = await getMovies(page, cat);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-orange-600/30 overflow-x-hidden">
      <DynamicHero 
        items={movies} 
        title="Movies" 
        subtitle="Experience cinema like never before. 4K HDR streaming with zero interruptions. The world of film awaits."
        type="movie"
      />

      <CategoryFilter 
        categories={categories} 
        selected={cat} 
        activeColorClass="bg-orange-600 border-orange-500 shadow-orange-900/50"
      />

      <main className="relative z-30 px-6 md:px-12 lg:px-24 pb-40 container mx-auto">
        {movies.length > 0 ? (
           <MovieGrid movies={movies} />
        ) : (
            <div className="flex justify-center items-center py-40 text-red-500 text-xl font-bold bg-red-500/5 rounded-2xl border border-red-500/10">
             No movies found or error loading content.
          </div>
        )}
       
        <Pagination page={page} />
      </main>
    </div>
  );
}
