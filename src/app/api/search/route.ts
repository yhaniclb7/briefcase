import { NextRequest, NextResponse } from "next/server";

interface SearchResult {
  title: string;
  url: string;
  description: string;
}

interface SearchResponse {
  query: string;
  results: SearchResult[];
}

export async function POST(request: NextRequest) {
  try {
    const { query } = await request.json();

    if (!query?.trim()) {
      return NextResponse.json(
        { error: "query is required" },
        { status: 400 }
      );
    }

    const BRAVE_API_KEY = process.env.BRAVE_SEARCH_API_KEY;

    if (BRAVE_API_KEY) {
      // Real Brave Search API integration
      const searchUrl = new URL("https://api.search.brave.com/res/v1/web/search");
      searchUrl.searchParams.set("q", query);
      searchUrl.searchParams.set("count", "10");

      const response = await fetch(searchUrl.toString(), {
        headers: {
          Accept: "application/json",
          "Accept-Encoding": "gzip",
          "X-Subscription-Token": BRAVE_API_KEY,
        },
      });

      if (!response.ok) {
        throw new Error(`Brave API error: ${response.status}`);
      }

      const data = await response.json();
      const results: SearchResult[] = (data.web?.results || []).map(
        (r: { title: string; url: string; description: string }) => ({
          title: r.title,
          url: r.url,
          description: r.description,
        })
      );

      return NextResponse.json({ query, results } satisfies SearchResponse);
    }

    // Mock search results when no API key is configured
    const mockResults: SearchResult[] = [
      {
        title: `${query} - Latest News and Updates`,
        url: "https://example.com/news",
        description: `Recent coverage and updates related to ${query}.`,
      },
      {
        title: `${query} | Company Profile & Overview`,
        url: "https://example.com/profile",
        description: `Comprehensive profile and background information for ${query}.`,
      },
      {
        title: `${query} - Crunchbase`,
        url: "https://example.com/crunchbase",
        description: `Funding history, investors, and key metrics for ${query}.`,
      },
    ];

    return NextResponse.json({
      query,
      results: mockResults,
    } satisfies SearchResponse);
  } catch {
    return NextResponse.json(
      { error: "Search failed" },
      { status: 500 }
    );
  }
}
