import { Router } from "express";

const router = Router();

const SYMBOLS: Record<string, string> = {
  SPY: "SPY",
  QQQ: "QQQ",
  BTC: "BTC-USD",
  ETH: "ETH-USD",
  GLD: "GLD",
  "ES=F": "ES=F",
  "NQ=F": "NQ=F",
};

router.get("/chart", async (req, res) => {
  try {
    const symbol = (req.query.symbol as string) || "SPY";
    const interval = (req.query.interval as string) || "1d";
    const range = (req.query.range as string) || "1y";
    const yahooSymbol = SYMBOLS[symbol] ?? symbol;

    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(yahooSymbol)}?interval=${interval}&range=${range}&includePrePost=false`;

    const response = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0",
        "Accept": "application/json",
      },
    });

    if (!response.ok) {
      res.status(502).json({ error: "Failed to fetch market data." });
      return;
    }

    const data = await response.json() as {
      chart?: {
        result?: Array<{
          timestamp?: number[];
          indicators?: {
            quote?: Array<{
              open?: (number | null)[];
              high?: (number | null)[];
              low?: (number | null)[];
              close?: (number | null)[];
              volume?: (number | null)[];
            }>;
          };
          meta?: { regularMarketPrice?: number; currency?: string };
        }>;
        error?: unknown;
      };
    };

    const result = data.chart?.result?.[0];
    if (!result) {
      res.status(502).json({ error: "No data returned." });
      return;
    }

    const timestamps = result.timestamp ?? [];
    const quote = result.indicators?.quote?.[0] ?? {};
    const opens = quote.open ?? [];
    const highs = quote.high ?? [];
    const lows = quote.low ?? [];
    const closes = quote.close ?? [];
    const volumes = quote.volume ?? [];

    const candles = timestamps
      .map((t, i) => ({
        time: t,
        open: opens[i],
        high: highs[i],
        low: lows[i],
        close: closes[i],
        volume: volumes[i],
      }))
      .filter(c => c.open != null && c.high != null && c.low != null && c.close != null)
      .map(c => ({
        time: c.time,
        open: c.open as number,
        high: c.high as number,
        low: c.low as number,
        close: c.close as number,
        volume: (c.volume ?? 0) as number,
      }));

    res.json({
      symbol,
      currency: result.meta?.currency ?? "USD",
      latestPrice: result.meta?.regularMarketPrice ?? closes[closes.length - 1],
      candles,
    });
  } catch (err) {
    console.error("[simulator/chart]", err);
    res.status(500).json({ error: "Server error fetching chart data." });
  }
});

export default router;
