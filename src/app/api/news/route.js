import { NextResponse } from "next/server";

const API_KEY = "c391ec4fa9eb47354d22619c88aa8835"; 
const BASE_URL = "https://gnews.io/api/v4";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q") || "technology";

  const endpoint =
    query === "general"
      ? `${BASE_URL}/top-headlines?lang=en&country=us&max=12&apikey=${API_KEY}`
      : `${BASE_URL}/search?q=${encodeURIComponent(
          query
        )}&lang=en&country=us&max=12&apikey=${API_KEY}`;

  console.log("🟡 Fetching from:", endpoint);

  try {
    const res = await fetch(endpoint, { cache: "no-store" });
    const data = await res.json();

    console.log("🟢 GNews Response:", data);

    if (!data.articles) {
      return NextResponse.json(
        { error: "No articles found" },
        { status: 404 }
      );
    }

    return NextResponse.json(data.articles);
  } catch (error) {
    console.error("🔥 GNews fetch error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
