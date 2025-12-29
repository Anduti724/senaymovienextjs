import { NextResponse } from "next/server";
import { tmdbGet } from "../../../lib/tmdb";

// Map UI categories to TMDB endpoints or genres
const categoryToEndpoint: Record<string, string> = {
  All: "/movie/popular",
  Action: "/discover/movie?with_genres=28",
  Drama: "/discover/movie?with_genres=18",
  Comedy: "/discover/movie?with_genres=35",
  Thriller: "/discover/movie?with_genres=53",
  Documentary: "/discover/movie?with_genres=99",
};

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const page = searchParams.get("page") || "1";
    const cat = searchParams.get("cat") || "All";
    const endpoint = categoryToEndpoint[cat] || categoryToEndpoint["All"];
    // If endpoint already has query params, append with &
    const url = endpoint.includes("?")
      ? `${endpoint}&language=en-US&page=${page}`
      : `${endpoint}?language=en-US&page=${page}`;
    const data = await tmdbGet(url);
    return NextResponse.json(data.results, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Error fetching movies" },
      { status: 500 }
    );
  }
}
