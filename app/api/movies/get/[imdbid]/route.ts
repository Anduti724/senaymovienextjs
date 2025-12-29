import { NextResponse } from "next/server";
import { tmdbGet } from "../../../../../lib/tmdb";

export async function GET(
  _request: Request,
  props: { params: Promise<{ imdbid: string }> }
) {
  const params = await props.params;
  try {
    const { imdbid } = params;
    if (!imdbid)
      return NextResponse.json(
        { message: "Please provide IMDb ID" },
        { status: 400 }
      );

    const data = await tmdbGet(`/movie/${Number(imdbid)}?language=en-US`);
    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Error fetching data" },
      { status: 500 }
    );
  }
}
