import { NextResponse } from "next/server";
import { tmdbGet } from "../../../lib/tmdb";

export async function GET() {
  try {
    const data = await tmdbGet("/movie/popular?language=en-US&page=1");
    return NextResponse.json(data.results);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Error fetching data" },
      { status: 500 }
    );
  }
}
