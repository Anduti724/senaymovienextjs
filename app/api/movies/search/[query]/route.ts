import { NextResponse } from "next/server";
import { tmdbGet } from "../../../../../lib/tmdb";

export async function GET(
  _request: Request,
  props: { params: Promise<{ query: string }> }
) {
  const params = await props.params;
  try {
    const { query } = params;
    if (!query)
      return NextResponse.json(
        { message: "Please provide query" },
        { status: 400 }
      );

    const data = await tmdbGet(
      `/search/multi?query=${encodeURIComponent(
        query
      )}&include_adult=false&language=en-US&page=1`
    );
    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Error fetching data" },
      { status: 500 }
    );
  }
}
