import { NextRequest, NextResponse } from "next/server";
import { tmdbGet } from "../../../../lib/tmdb";

export async function GET(
  req: NextRequest,
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;
  try {
    const id = params.id;
    if (!id)
      return NextResponse.json(
        { message: "Missing movie id" },
        { status: 400 }
      );
    const data = await tmdbGet(`/movie/${id}?language=en-US`);
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json(
      { message: "Error fetching movie detail", error: String(err) },
      { status: 500 }
    );
  }
}
