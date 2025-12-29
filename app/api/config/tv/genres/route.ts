import { NextResponse } from "next/server";
import { tmdbGet } from "../../../../../lib/tmdb";

export async function GET() {
  try {
    const data = await tmdbGet("/genre/tv/list?language=en");
    return NextResponse.json(data.genres);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Error fetching data" },
      { status: 500 }
    );
  }
}
