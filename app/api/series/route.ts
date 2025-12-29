import { NextResponse } from "next/server";
import { tmdbGet } from "../../../lib/tmdb";

// Map UI categories to TMDB endpoints or genres for series
const categoryToEndpoint: Record<string, string> = {
  All: "/tv/popular",
  Drama: "/discover/tv?with_genres=18",
  Comedy: "/discover/tv?with_genres=35",
  "Sci-Fi": "/discover/tv?with_genres=10765",
  Documentary: "/discover/tv?with_genres=99",
};

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const page = searchParams.get("page") || "1";
    const cat = searchParams.get("cat") || "All";
    const endpoint = categoryToEndpoint[cat] || categoryToEndpoint["All"];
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
      { message: "Error fetching series" },
      { status: 500 }
    );
  }
}
