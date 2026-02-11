import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { q } = req.query;

  if (!q || typeof q !== "string") {
    return res.status(400).json([]);
  }

  try {
    const response = await fetch(
      `https://serpapi.com/search.json?q=${encodeURIComponent(q)}&engine=google_shopping&api_key=${process.env.SERPAPI_KEY}`
    );

    const data = await response.json();

    const results = data.shopping_results?.map((item: any) => ({
      id: item.product_id || item.link,
      name: item.title,
      brand: item.source,
      source: item.link,
    })) || [];

    res.status(200).json(results);
  } catch (error) {
    console.error("SerpAPI error:", error);
    res.status(500).json([]);
  }
}
