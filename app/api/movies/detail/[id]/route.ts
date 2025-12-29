import { NextResponse } from "next/server";
import { tmdbGet } from "../../../../../lib/tmdb";

export async function GET(
  _request: Request,
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;
  try {
    const { id } = params;
    if (!id)
      return NextResponse.json(
        { message: "Please provide movie ID" },
        { status: 400 }
      );

    const data = await tmdbGet(`/movie/${Number(id)}?language=en-US`);
    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: "Error fetching data" },
      { status: 500 }
    );
  }
}
