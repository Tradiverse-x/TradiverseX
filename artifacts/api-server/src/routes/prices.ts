import { Router } from "express";

const router = Router();

const DEFAULT_SYMBOLS = ["SPY", "^DJI", "QQQ", "^IXIC"];

interface YahooQuote {
  symbol: string;
  shortName?: string;
  longName?: string;
  regularMarketPrice?: number;
  regularMarketChange?: number;
  regularMarketChangePercent?: number;
  regularMarketPreviousClose?: number;
  marketState?: string;
}

router.get("/", async (req, res) => {
  try {
    const raw = String(req.query.symbols || DEFAULT_SYMBOLS.join(","));
    const symbols = raw
      .split(",")
      .map(s => s.trim().toUpperCase())
      .filter(Boolean)
      .slice(0, 10)
      .join(",");

    const url = `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${encodeURIComponent(symbols)}&fields=symbol,shortName,longName,regularMarketPrice,regularMarketChange,regularMarketChangePercent,regularMarketPreviousClose,marketState`;

    const resp = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "Accept": "application/json",
      },
    });

    if (!resp.ok) {
      res.status(502).json({ error: "Failed to fetch prices" });
      return;
    }

    const json = await resp.json() as { quoteResponse?: { result?: YahooQuote[] } };
    const quotes = (json?.quoteResponse?.result ?? []).map((q: YahooQuote) => ({
      symbol: q.symbol,
      name: q.shortName ?? q.longName ?? q.symbol,
      price: q.regularMarketPrice ?? 0,
      change: q.regularMarketChange ?? 0,
      changePercent: q.regularMarketChangePercent ?? 0,
      prevClose: q.regularMarketPreviousClose ?? 0,
      marketState: q.marketState ?? "REGULAR",
    }));

    res.json({ quotes });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch prices" });
  }
});

export default router;
