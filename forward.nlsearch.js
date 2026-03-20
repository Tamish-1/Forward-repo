/**
 * AI Natural Language Movie & TV Search Module
 */

const API_BASE = "https://fluxapi.vvebo.vip/v1/nlsearch";

WidgetMetadata = {
  id: "forward.nlsearch",
  title: "AI Search",
  version: "1.2.0",
  requiredVersion: "0.0.1",
  description: "Describe what you want to watch in natural language. AI understands your intent and finds matching content. Daily limits apply; Pro users get higher quotas.",
  author: "Forward",
  site: "https://github.com/InchStudio/ForwardWidgets",
  modules: [
    {
      id: "aiDiscover",
      title: "AI Discover",
      functionName: "nlSearch",
      cacheDuration: 3600,
      params: [
        {
          name: "keyword",
          title: "Describe what you want to watch",
          type: "input",
          value: "Recommend something good",
          description: "Use natural language and AI will find content for you",
          placeholders: [
            { title: "Recommend something good", value: "Recommend something good" },
            { title: "High-rated sci-fi movies from last year", value: "High-rated sci-fi movies from last year" },
            { title: "Movies by Christopher Nolan", value: "Movies by Christopher Nolan" },
            { title: "Movies like Inception", value: "Movies like Inception" },
          ],
        },
        {
          name: "language",
          title: "Language",
          type: "language",
          value: "en-US",
        },
        {
          name: "userId",
          title: "User ID",
          type: "userId",
        },
      ],
    },
  ],
  search: {
    title: "AI Search",
    functionName: "nlSearch",
    params: [
      {
        name: "keyword",
        title: "Search keyword",
        type: "input",
        description: "Describe what you want to watch, AI will find it",
        placeholders: [
          { title: "High-rated sci-fi movies from last year", value: "High-rated sci-fi movies from last year" },
          { title: "Movies by Christopher Nolan", value: "Movies by Christopher Nolan" },
          { title: "Movies like Inception", value: "Movies like Inception" },
          { title: "Popular recent TV shows", value: "Popular recent TV shows" },
        ],
      },
      {
        name: "language",
        title: "Language",
        type: "language",
        value: "en-US",
      },
      {
        name: "userId",
        title: "User ID",
        type: "userId",
      },
    ],
  },
};

async function nlSearch(params = {}) {
  const keyword = (params.keyword || params.query || "").trim();
  if (!keyword) throw new Error("Please enter a search description");

  const language = params.language || "en-US";

  try {
    const response = await Widget.http.post(
      `${API_BASE}/search`,
      { query: keyword, userId: params.userId || "", language: language },
      { headers: { "Content-Type": "application/json" } }
    );

    const data = response.data;

    if (!data || !data.success) {
      throw new Error((data && data.message) || "Search failed");
    }

    return data.data || [];
  } catch (error) {
    console.error("[AI Search] Request failed:", error.message || error);
    throw new Error("AI search service is temporarily unavailable, please try again later");
  }
}
