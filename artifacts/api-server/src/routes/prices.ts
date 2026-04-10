import { Router } from "express";

const router = Router();

const DEFAULT_SYMBOLS = ["SPY", "^DJI", "QQQ", "^IXIC"];

interface YahooMeta {
  symbol: string;
  longName?: string;
  shortName?: string;
  regularMarketPrice?: number;
  chartPreviousClose?: number;
  regularMarketDayHigh?: number;
  regularMarketDayLow?: number;
  regularMarketTime?: number;
  marketState?: string;
  currency?: string;
  exchangeTimezoneName?: string;
}

async function fetchQuote(symbol: string): Promise<{
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  prevClose: number;
  marketState: string;
  asOf: number;
} | null> {
  try {
    const encoded = encodeURIComponent(symbol);
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encoded}?interval=1m&range=1d`;
    const resp = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
        "Accept": "application/json",
      },
    });
    if (!resp.ok) return null;
    const json = await resp.json() as { chart?: { result?: { meta: YahooMeta }[] } };
    const meta = json?.chart?.result?.[0]?.meta;
    if (!meta) return null;

    const price = meta.regularMarketPrice ?? 0;
    const prevClose = meta.chartPreviousClose ?? price;
    const change = price - prevClose;
    const changePercent = prevClose !== 0 ? (change / prevClose) * 100 : 0;

    return {
      symbol: meta.symbol ?? symbol,
      name: meta.shortName ?? meta.longName ?? symbol,
      price,
      change,
      changePercent,
      prevClose,
      marketState: meta.marketState ?? "REGULAR",
      asOf: meta.regularMarketTime ? meta.regularMarketTime * 1000 : Date.now(),
    };
  } catch {
    return null;
  }
}

router.get("/", async (req, res) => {
  try {
    const raw = String(req.query.symbols || DEFAULT_SYMBOLS.join(","));
    const symbols = raw
      .split(",")
      .map(s => s.trim())
      .filter(Boolean)
      .slice(0, 10);

    const results = await Promise.all(symbols.map(fetchQuote));
    const quotes = results.filter(Boolean);

    res.set("Cache-Control", "no-store, no-cache, must-revalidate");
    res.set("Pragma", "no-cache");
    res.json({ quotes, fetchedAt: Date.now() });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch prices" });
  }
});

export default router;
