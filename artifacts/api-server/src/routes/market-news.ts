import { Router } from "express";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const feeds = [
      "https://feeds.finance.yahoo.com/rss/2.0/headline?s=%5EGSPC,%5EDJI,%5EIXIC&region=US&lang=en-US",
      "https://feeds.finance.yahoo.com/rss/2.0/headline?s=SPY,QQQ,GLD,OIL&region=US&lang=en-US",
    ];

    const results = await Promise.allSettled(
      feeds.map(url =>
        fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } }).then(r => r.text())
      )
    );

    const items: { title: string; link: string; pubDate: string }[] = [];
    const seen = new Set<string>();

    for (const result of results) {
      if (result.status !== "fulfilled") continue;
      const text = result.value;
      const itemMatches = text.match(/<item>([\s\S]*?)<\/item>/g) || [];

      for (const item of itemMatches) {
        const titleMatch =
          item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/) ||
          item.match(/<title>(.*?)<\/title>/);
        const linkMatch = item.match(/<link>(.*?)<\/link>/);
        const pubDateMatch = item.match(/<pubDate>(.*?)<\/pubDate>/);

        if (titleMatch && titleMatch[1]) {
          const title = titleMatch[1].trim();
          if (!seen.has(title)) {
            seen.add(title);
            items.push({
              title,
              link: linkMatch ? linkMatch[1].trim() : "#",
              pubDate: pubDateMatch ? pubDateMatch[1].trim() : "",
            });
          }
        }
      }
    }

    res.json({ items: items.slice(0, 20) });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch market news" });
  }
});

export default router;
