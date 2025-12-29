import { NextResponse } from "next/server";
import { tmdbGet } from "../../../../../lib/tmdb";

export async function GET(
  request: Request,
  props: { params: Promise<{ pageno: string }> }
) {
  const params = await props.params;
  try {
    const { pageno } = params;
    const url = new URL(request.url);
    const genreId = url.searchParams.get("genreId");

    if (!pageno) {
      return NextResponse.json(
        { message: "Please provide page number" },
        { status: 400 }
      );
    }

    let path = `/discover/movie?include_adult=false&include_video=false&language=en-US&page=${Number(
      pageno
    )}&sort_by=popularity.desc`;

    if (genreId) path += `&with_genres=${genreId}`;

    const data = await tmdbGet(path);
    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Error fetching data" },
      { status: 500 }
    );
  }
}
