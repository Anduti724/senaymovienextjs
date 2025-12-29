import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY as string);

const processAIResponse = (rawResponse: string) => {
  const cleanedJson = rawResponse
    .replace(/```json/g, "")
    .replace(/```/g, "")
    .replace(/^JSON\s*:/i, "")
    .trim();
  return JSON.parse(cleanedJson);
};

const model = genAI.getGenerativeModel({
  model: "gemini-2.5-flash", // or "gemini-1.5-turbo"
});

const generationConfig = {
  temperature: 0.9,
  topP: 1,
  maxOutputTokens: 8192,
  responseMimeType: "text/plain",
};

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    const parts = [
      {
        text:
          "find Movies/series Provide a list of movies and TV series in JSON format without ```json, including the movie/series title, type (movie or tv), and year of release,imdbid/tmdbid as id(only the no). Use the following structure: Do not include any additional text or explanations. or answer I Don't Know This movie " +
          prompt,
      },
      { text: "" },
    ];
    const result = await model.generateContent({
      contents: [{ role: "user", parts }],
      generationConfig,
    });
    const rawResponse = await result.response.text();
    try {
      const data = processAIResponse(rawResponse);
      return NextResponse.json(data);
    } catch (error) {
      return NextResponse.json(
        { message: "The response is not JSON", raw: rawResponse },
        { status: 500 }
      );
    }
  } catch (err) {
    return NextResponse.json(
      { message: "AI search error", error: String(err) },
      { status: 500 }
    );
  }
}
