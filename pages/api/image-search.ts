import type { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { query } = req.query;

  if (!query) {
    return res.status(400).json({ error: "Missing query" });
  }

  try {
    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${query}&per_page=12`,
      {
        headers: {
          Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`,
        },
      }
    );

    const data = await response.json();

    const results = data.results.map((img: any) => ({
      id: img.id,
      thumbnail: img.urls.small,
      full: img.urls.full,
      alt: img.alt_description,
      source: img.links.html,
    }));

    res.status(200).json(results);
  } catch (error) {
    console.error("Unsplash error:", error);
    res.status(500).json([]);
  }
}
