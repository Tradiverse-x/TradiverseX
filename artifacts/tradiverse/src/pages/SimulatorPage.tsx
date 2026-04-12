import { useEffect, useRef, useState, useCallback } from "react";
import { createChart, ColorType, CandlestickSeries, type IChartApi, type Time } from "lightweight-charts";
import { TrendingUp, TrendingDown, Target, AlertTriangle, Activity, RotateCcw, ChevronLeft } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

// ── Account constants ────────────────────────────────────────────────────────
const STARTING_BALANCE = 50_000;
const MLL_OFFSET       = 2_000;   // MLL trails HWM by this amount
const MLL_LOCK         = 50_000;  // MLL never rises above starting balance
const MAX_DAILY_LOSS   = 2_000;   // max daily loss allowed
const PROFIT_TARGET    = 3_000;   // profit target to "pass"
const TICK_SIZE         = 0.25;   // MTC: 0.25 per tick
const TICK_VALUE        = 12.50;  // $12.50 per tick per contract
const STARTING_PRICE    = 5_047;  // realistic MES-like starting price
const TIMEFRAMES        = ["1m", "5m", "15m"] as const;
const LS_KEY            = "tradiverse_lab_state";
type Timeframe = typeof TIMEFRAMES[number];

// ── Types ────────────────────────────────────────────────────────────────────
interface Candle { time: number; open: number; high: number; low: number; close: number }
interface Position { side: "long" | "short"; qty: number; entryPrice: number; entryTime: number; maxFav: number; maxAdv: number; stopLoss: number }
interface ClosedTrade { id: string; side: "long" | "short"; qty: number; entryPrice: number; exitPrice: number; pnl: number; maxFav: number; maxAdv: number; time: number; stopLossHit: boolean; stopPrice: number }
interface Feedback { grade: "A" | "B" | "C" | "D"; headline: string; detail: string; pnl: number }

// ── Helpers ───────────────────────────────────────────────────────────────────
function fmt(n: number, d = 2) { return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }); }
function fmtPnl(n: number) { return (n >= 0 ? "+" : "") + "$" + fmt(Math.abs(n)); }
function roundToTick(p: number) { return Math.round(p / TICK_SIZE) * TICK_SIZE; }
function pnlFromPoints(points: number, qty: number) { return (points / TICK_SIZE) * TICK_VALUE * qty; }

// ── localStorage helpers ──────────────────────────────────────────────────────
interface LabState { balance: number; realizedPnl: number; highWaterMark: number; trades: ClosedTrade[]; failed?: boolean; passed?: boolean }
function loadLabState(): Partial<LabState> {
  try { const raw = localStorage.getItem(LS_KEY); return raw ? JSON.parse(raw) : {}; } catch { return {}; }
}
function saveLabState(s: LabState) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch { /* ignore */ }
}

// ── Random candle engine ──────────────────────────────────────────────────────
// ES realistic: 1m candle body ~0.5-2pts, full range ~1-4pts
function makeCandle(prevClose: number, trendBias: number, ts: number): Candle {
  // Randomise per-candle regime: 50% quiet, 35% normal, 15% hot
  const r = Math.random();
  const volBase = r < 0.50 ? 0.00012 : r < 0.85 ? 0.00022 : 0.00042;
  const vol = prevClose * volBase;              // quiet≈0.6pt, normal≈1.1pt, hot≈2.1pt
  const drift = trendBias * prevClose * 0.000025; // gentle drift
  const body = (Math.random() - 0.48) * vol + drift;
  const open = roundToTick(prevClose);
  const close = roundToTick(open + body);
  const wickMult = 0.15 + Math.random() * 0.35;
  const highWick = Math.random() * vol * wickMult;
  const lowWick = Math.random() * vol * wickMult;
  return {
    time: ts,
    open,
    high: roundToTick(Math.max(open, close) + highWick),
    low: roundToTick(Math.min(open, close) - lowWick),
    close,
  };
}

function generateHistory(count: number, tf: Timeframe): Candle[] {
  const secs = tf === "1m" ? 60 : tf === "5m" ? 300 : 900;
  const now = Math.floor(Date.now() / 1000);
  const start = now - count * secs;
  const candles: Candle[] = [];
  let price = STARTING_PRICE + (Math.random() - 0.5) * 40;
  let trend = (Math.random() - 0.5) * 2;
  let trendLife = Math.floor(Math.random() * 12 + 5);

  for (let i = 0; i < count; i++) {
    trendLife--;
    if (trendLife <= 0) { trend = (Math.random() - 0.5) * 2; trendLife = Math.floor(Math.random() * 12 + 5); }
    const c = makeCandle(price, trend, start + i * secs);
    candles.push(c);
    price = c.close;
  }
  return candles;
}

// ── Feedback engine ───────────────────────────────────────────────────────────
function buildFeedback(trade: ClosedTrade): Feedback {
  const pnl = trade.pnl;
  const pts = Math.abs(trade.entryPrice - trade.exitPrice);
  const mfe = trade.maxFav;
  const mae = trade.maxAdv;
  const leftOnTable = mfe - pts;

  // ── Stop loss was hit (auto-exit) ──────────────────────────────────────────
  if (trade.stopLossHit) {
    const stopDist = Math.abs(trade.entryPrice - trade.stopPrice);
    if (mae <= stopDist * 1.1) {
      // Exited cleanly at or near the planned stop — this is GOOD discipline
      return {
        grade: "A",
        pnl,
        headline: "Stopped out — and that's perfectly fine.",
        detail: `Being wrong on direction is part of trading. Everyone loses sometimes. What matters is that you had a plan and you stuck to it. Your stop was at ${fmt(trade.stopPrice)} and price hit it — that's exactly how a professional manages risk. One loss means nothing. Consistency does.`,
      };
    } else {
      // Stop triggered but they held through more heat than their planned stop first
      return {
        grade: "B",
        pnl,
        headline: "Stopped out — but you had more heat than planned.",
        detail: `Your stop triggered at ${fmt(trade.stopPrice)}, but price moved ${fmt(mae, 2)} pts against you before that — more than your ${fmt(stopDist, 2)} pt risk. This happens when price gaps through a stop. Keep your stops tight and don't widen them mid-trade. The exit was still disciplined.`,
      };
    }
  }

  // ── Winning trades ─────────────────────────────────────────────────────────
  if (pnl > 0) {
    if (mae < pts * 0.25) {
      return { grade: "A", pnl, headline: "Clean trade.", detail: `Conviction entry with minimal heat — price barely breathed against you (${fmt(mae, 2)} pts) and you captured ${fmt(pts, 2)} points. That's what a high-quality setup looks like. Repeat this process.` };
    } else if (leftOnTable > pts * 0.5) {
      return { grade: "B", pnl, headline: "Profitable — but you left money on the table.", detail: `Price moved ${fmt(mfe, 2)} pts in your favor but you only captured ${fmt(pts, 2)}. You were right on direction — consider setting a target before you enter so you let winners run a little further.` };
    } else {
      return { grade: "B", pnl, headline: "Good trade.", detail: `Solid execution. You were right on direction, managed ${fmt(mae, 2)} pts of heat, and booked a profit. Watch the heat number over time — consistently limiting drawdown on winners is an elite skill.` };
    }
  }

  // ── Scratch ────────────────────────────────────────────────────────────────
  if (pnl === 0) {
    return { grade: "C", pnl, headline: "Scratch trade.", detail: "Breaking even is fine — protecting capital is a skill most traders never develop. Focus on whether your entry had a clear reason before you clicked." };
  }

  // ── Losing trades (manual exit — no stop hit) ──────────────────────────────
  const stopDist = Math.abs(trade.entryPrice - trade.stopPrice);
  if (pts <= stopDist * 1.05) {
    // Closed manually near their stop — that's still disciplined
    return { grade: "B", pnl, headline: "Controlled loss.", detail: `Direction didn't go your way, but you closed near your planned risk level (${fmt(stopDist, 2)} pts). That's professional trading. A loss that follows your plan is not a mistake — it's the cost of doing business.` };
  } else if (pts <= stopDist * 2) {
    return { grade: "C", pnl, headline: "Loss — slightly past your plan.", detail: `You closed at ${fmt(pts, 2)} pts loss, a bit beyond your ${fmt(stopDist, 2)} pt stop. Next time let the stop work automatically — hesitation costs money and discipline over time.` };
  } else {
    return { grade: "D", pnl, headline: "Loss — you held too long.", detail: `You held through ${fmt(mae, 2)} pts of heat and took a ${fmt(pts, 2)} pt loss when your plan risked ${fmt(stopDist, 2)} pts. The market told you early it wasn't working. Next time, trust your stop. Honor the plan you made before emotion entered.` };
  }
}

// ── Main component ────────────────────────────────────────────────────────────
export default function SimulatorPage() {
  const chartRef = useRef<IChartApi | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const seriesRef = useRef<any | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const candlesRef = useRef<Candle[]>([]);
  const liveRef = useRef<Candle | null>(null);
  const trendRef = useRef(0);
  const trendLifeRef = useRef(0);
  const tickCountRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // Market regime: quiet = battle/freeze, normal = steady drift, hot = momentum
  const regimeRef = useRef<"quiet" | "normal" | "hot">("normal");
  const regimeLifeRef = useRef(0);
  // Price line handles (removable)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const entryLineRef = useRef<any>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const stopLineRef = useRef<any>(null);

  // ── Drawing tools ─────────────────────────────────────────────────────────
  const [drawMode, setDrawMode] = useState<'none' | 'hline' | 'zone'>('none');
  const drawModeRef = useRef<'none' | 'hline' | 'zone'>('none');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const drawnLinesRef = useRef<any[]>([]); // price line handles
  const [zones, setZones] = useState<{ id: number; top: number; bottom: number }[]>([]);
  const zonesRef = useRef<{ id: number; top: number; bottom: number }[]>([]);
  const [zoneRects, setZoneRects] = useState<{ id: number; y: number; h: number }[]>([]);
  const [hasDrawings, setHasDrawings] = useState(false);
  const zoneAnchorRef = useRef<number | null>(null);
  const zoneIdCounterRef = useRef(0);
  const chartWrapRef = useRef<HTMLDivElement>(null);

  // Load persisted state
  const _saved = loadLabState();

  const [tf, setTf] = useState<Timeframe>("1m");
  const [latestPrice, setLatestPrice] = useState(STARTING_PRICE);
  const [balance, setBalance] = useState(_saved.balance ?? STARTING_BALANCE);
  const [dailyStartBalance] = useState(_saved.balance ?? STARTING_BALANCE);
  const [realizedPnl, setRealizedPnl] = useState(_saved.realizedPnl ?? 0);
  const [position, setPosition] = useState<Position | null>(null);
  const [trades, setTrades] = useState<ClosedTrade[]>(_saved.trades ?? []);
  const [qty, setQty] = useState(1);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [failed, setFailed] = useState(_saved.failed ?? false);
  const [passed, setPassed] = useState(_saved.passed ?? false);
  // Live bid/ask quote
  const [bid, setBid] = useState(STARTING_PRICE - TICK_SIZE);
  const [ask, setAsk] = useState(STARTING_PRICE + TICK_SIZE);
  const [bidSize, setBidSize] = useState(12);
  const [askSize, setAskSize] = useState(8);
  // Stop loss — distance in points (required before entering)
  const [stopDist, setStopDist] = useState(2); // default 2pt stop
  const [customDistStr, setCustomDistStr] = useState("2");
  const [usingCustom, setUsingCustom] = useState(true); // 2 starts in the custom slot
  const stopLossRef = useRef<number | null>(null); // current active stop price
  const positionRef = useRef<Position | null>(null);
  const [highWaterMark, setHighWaterMark] = useState(_saved.highWaterMark ?? STARTING_BALANCE);
  const highWaterMarkRef = useRef(_saved.highWaterMark ?? STARTING_BALANCE);

  // Keep positionRef in sync
  useEffect(() => { positionRef.current = position; }, [position]);

  // Unrealized P&L
  const uPnl = position
    ? pnlFromPoints(position.side === "long" ? latestPrice - position.entryPrice : position.entryPrice - latestPrice, position.qty)
    : 0;
  const effectiveBalance = balance + uPnl;
  const dailyPnl = effectiveBalance - dailyStartBalance;

  // Dynamic trailing MLL: trails HWM by MLL_OFFSET, locks at MLL_LOCK (starting balance)
  const mll = Math.min(MLL_LOCK, highWaterMark - MLL_OFFSET);
  const mllRef = useRef(mll);
  useEffect(() => { mllRef.current = mll; }, [mll]);

  // Update high water mark whenever equity rises
  useEffect(() => {
    if (effectiveBalance > highWaterMarkRef.current) {
      highWaterMarkRef.current = effectiveBalance;
      setHighWaterMark(effectiveBalance);
    }
  }, [effectiveBalance]);

  // Persist state to localStorage on every change (including fail/pass)
  useEffect(() => {
    saveLabState({ balance, realizedPnl, highWaterMark, trades, failed, passed });
  }, [balance, realizedPnl, highWaterMark, trades, failed, passed]);

  const atMll = effectiveBalance <= mll;
  const atDailyMax = dailyPnl <= -MAX_DAILY_LOSS;
  const hasPassedTarget = realizedPnl >= PROFIT_TARGET;

  // ── Chart init ──────────────────────────────────────────────────────────────
  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    const chart = createChart(container, {
      width: container.clientWidth,
      height: container.clientHeight,
      layout: { background: { type: ColorType.Solid, color: "#0d0d0d" }, textColor: "#555" },
      grid: { vertLines: { color: "#141414" }, horzLines: { color: "#141414" } },
      crosshair: { mode: 1 },
      rightPriceScale: { borderColor: "#1a1a1a" },
      timeScale: { borderColor: "#1a1a1a", timeVisible: true, secondsVisible: false },
    });

    const series = chart.addSeries(CandlestickSeries, {
      upColor: "#26a69a", downColor: "#ef5350",
      borderVisible: false,
      wickUpColor: "#26a69a", wickDownColor: "#ef5350",
    });

    chartRef.current = chart;
    seriesRef.current = series;

    const ro = new ResizeObserver(() => chart.applyOptions({ width: container.clientWidth, height: container.clientHeight }));
    ro.observe(container);
    return () => { ro.disconnect(); chart.remove(); };
  }, []);

  // ── Keep drawModeRef in sync ───────────────────────────────────────────────
  useEffect(() => { drawModeRef.current = drawMode; }, [drawMode]);

  // ── RAF loop: keep zone SVG rects locked to price coordinates ─────────────
  useEffect(() => {
    let rafId: number;
    const tick = () => {
      if (seriesRef.current && zonesRef.current.length > 0) {
        const rects = zonesRef.current.map(z => {
          const y1 = seriesRef.current!.priceToCoordinate(z.top);
          const y2 = seriesRef.current!.priceToCoordinate(z.bottom);
          if (y1 == null || y2 == null) return null;
          return { id: z.id, y: Math.min(y1, y2), h: Math.abs(y2 - y1) };
        }).filter(Boolean) as { id: number; y: number; h: number }[];
        setZoneRects(rects);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // ── Drawing event handlers ─────────────────────────────────────────────────
  const handleChartClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (drawModeRef.current !== 'hline') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const price = seriesRef.current?.coordinateToPrice(y);
    if (price == null) return;
    const line = seriesRef.current?.createPriceLine({
      price,
      color: '#a78bfa',
      lineWidth: 1,
      lineStyle: 2, // dashed
      axisLabelVisible: true,
      title: price.toFixed(2),
    });
    if (line) { drawnLinesRef.current.push(line); setHasDrawings(true); }
  }, []);

  const handleChartMouseDown = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (drawModeRef.current !== 'zone') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const price = seriesRef.current?.coordinateToPrice(e.clientY - rect.top);
    if (price != null) zoneAnchorRef.current = price;
  }, []);

  const handleChartMouseUp = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (drawModeRef.current !== 'zone' || zoneAnchorRef.current == null) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const price = seriesRef.current?.coordinateToPrice(e.clientY - rect.top);
    const anchor = zoneAnchorRef.current;
    zoneAnchorRef.current = null;
    if (price == null || Math.abs(price - anchor) < 0.1) return;
    const id = ++zoneIdCounterRef.current;
    const zone = { id, top: Math.max(anchor, price), bottom: Math.min(anchor, price) };
    zonesRef.current = [...zonesRef.current, zone];
    setZones([...zonesRef.current]);
    setHasDrawings(true);
  }, []);

  const clearDrawings = useCallback(() => {
    drawnLinesRef.current.forEach(l => seriesRef.current?.removePriceLine(l));
    drawnLinesRef.current = [];
    zonesRef.current = [];
    setZones([]);
    setZoneRects([]);
    setHasDrawings(false);
    setDrawMode('none');
  }, []);

  // ── Load/reload history when timeframe changes ──────────────────────────────
  const startStreaming = useCallback((tfArg: Timeframe) => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    tickCountRef.current = 0;

    const candles = generateHistory(80, tfArg);
    candlesRef.current = candles;
    trendRef.current = (Math.random() - 0.5) * 2;
    trendLifeRef.current = Math.floor(Math.random() * 10 + 5);

    const last = candles[candles.length - 1];
    setLatestPrice(last.close);
    setBid(roundToTick(last.close - TICK_SIZE));
    setAsk(roundToTick(last.close + TICK_SIZE));

    if (seriesRef.current) {
      seriesRef.current.setData(candles.map(c => ({ ...c, time: c.time as Time })));
      chartRef.current?.timeScale().fitContent();
    }

    // Live candle seed
    const tfSecs = tfArg === "1m" ? 60 : tfArg === "5m" ? 300 : 900;
    // Scale ticks-per-candle with timeframe so 5m and 15m actually take longer
    const ticksPerCandle = tfArg === "1m" ? 20 : tfArg === "5m" ? 60 : 120;
    liveRef.current = { time: last.time + tfSecs, open: last.close, high: last.close, low: last.close, close: last.close };

    intervalRef.current = setInterval(() => {
      tickCountRef.current += 1;
      const prev = liveRef.current!;

      // ── Market regime transitions ────────────────────────────────────────
      regimeLifeRef.current -= 1;
      if (regimeLifeRef.current <= 0) {
        const r = Math.random();
        if (r < 0.30) {
          regimeRef.current = "quiet";     // 30%: brief consolidation
          regimeLifeRef.current = Math.floor(Math.random() * 6 + 4);
        } else if (r < 0.82) {
          regimeRef.current = "normal";    // 52%: steady drift — dominant mode
          regimeLifeRef.current = Math.floor(Math.random() * 10 + 5);
        } else {
          regimeRef.current = "hot";       // 18%: momentum push
          regimeLifeRef.current = Math.floor(Math.random() * 6 + 3);
        }
      }

      // Update trend occasionally
      trendLifeRef.current -= 1;
      if (trendLifeRef.current <= 0) {
        trendRef.current = (Math.random() - 0.5) * 1.4;
        trendLifeRef.current = Math.floor(Math.random() * 12 + 6);
      }

      // ── Per-regime volatility ────────────────────────────────────────────
      // quiet ≈ 1 tick movement, normal ≈ 1-3 ticks, hot ≈ 3-5 ticks
      const volMap = { quiet: 0.000045, normal: 0.000110, hot: 0.000220 };
      const driftMap = { quiet: 0.000008, normal: 0.000025, hot: 0.000055 };
      const vol = prev.close * volMap[regimeRef.current];
      const drift = trendRef.current * prev.close * driftMap[regimeRef.current];

      // In quiet regime: ~15% of ticks print flat (brief battle), not 35%
      let tick = (Math.random() - 0.49) * vol + drift;
      if (regimeRef.current === "quiet" && Math.random() < 0.15) {
        tick = 0;
      }

      const newClose = roundToTick(prev.close + tick);

      const updated: Candle = {
        time: prev.time,
        open: prev.open,
        high: roundToTick(Math.max(prev.high, newClose)),
        low: roundToTick(Math.min(prev.low, newClose)),
        close: newClose,
      };
      liveRef.current = updated;

      setLatestPrice(newClose);

      // ── Auto stop-loss trigger ───────────────────────────────────────────
      const activePos = positionRef.current;
      if (activePos && stopLossRef.current !== null) {
        const sl = stopLossRef.current;
        const stopped = activePos.side === "long" ? newClose <= sl : newClose >= sl;
        if (stopped) {
          // Close at stop price (or newClose if it gapped through)
          const exitAtStop = activePos.side === "long"
            ? Math.min(newClose, sl)
            : Math.max(newClose, sl);
          closePositionAtStop(roundToTick(exitAtStop));
          return;
        }
      }

      // ── Bid / Ask update ─────────────────────────────────────────────────
      // ES always quotes 0.25pt spread (1 tick); widen to 0.50pt only on hot pushes
      const spread = regimeRef.current === "hot" ? TICK_SIZE : 0;
      setBid(roundToTick(newClose - TICK_SIZE));
      setAsk(roundToTick(newClose + spread));
      // Sizes flicker each tick for realism
      if (Math.random() < 0.6) {
        setBidSize(Math.floor(Math.random() * 45) + 2);
        setAskSize(Math.floor(Math.random() * 45) + 2);
      }

      // Update position MAE/MFE
      setPosition(pos => {
        if (!pos) return pos;
        const favPoints = pos.side === "long" ? newClose - pos.entryPrice : pos.entryPrice - newClose;
        const advPoints = pos.side === "long" ? pos.entryPrice - newClose : newClose - pos.entryPrice;
        return {
          ...pos,
          maxFav: Math.max(pos.maxFav, favPoints),
          maxAdv: Math.max(pos.maxAdv, advPoints),
        };
      });

      seriesRef.current?.update({ ...updated, time: updated.time as Time });

      // Check if candle is "complete" (after ticksPerCandle ticks)
      if (tickCountRef.current % ticksPerCandle === 0) {
        candlesRef.current = [...candlesRef.current, updated];
        const nextTime = updated.time + tfSecs;
        liveRef.current = { time: nextTime, open: newClose, high: newClose, low: newClose, close: newClose };
      }
    }, 1200);

    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, []);

  useEffect(() => {
    const cleanup = startStreaming(tf);
    return cleanup;
  }, [tf, startStreaming]);

  // ── Helpers: remove price lines from chart ───────────────────────────────────
  function clearPriceLines() {
    try {
      if (entryLineRef.current) { seriesRef.current?.removePriceLine(entryLineRef.current); entryLineRef.current = null; }
      if (stopLineRef.current) { seriesRef.current?.removePriceLine(stopLineRef.current); stopLineRef.current = null; }
    } catch { /* ignore */ }
  }

  // ── Orders ──────────────────────────────────────────────────────────────────
  function placeOrder(side: "long" | "short") {
    if (failed || passed || !latestPrice) return;
    const price = roundToTick(latestPrice + (side === "long" ? TICK_SIZE * 2 : -TICK_SIZE * 2));
    if (position) {
      if (position.side !== side) closePositionInternal(side, price);
      return;
    }
    const sl = roundToTick(side === "long" ? price - stopDist : price + stopDist);
    stopLossRef.current = sl;
    setFeedback(null);
    const p: Position = { side, qty, entryPrice: price, entryTime: Date.now(), maxFav: 0, maxAdv: 0, stopLoss: sl };
    setPosition(p);

    // Draw entry + stop price lines
    try {
      entryLineRef.current = seriesRef.current?.createPriceLine({
        price,
        color: side === "long" ? "#26a69a" : "#ef5350",
        lineWidth: 1, lineStyle: 2, axisLabelVisible: true,
        title: `${side === "long" ? "▲" : "▼"} ${qty} @ ${fmt(price)}`,
      });
      stopLineRef.current = seriesRef.current?.createPriceLine({
        price: sl,
        color: "#ff6b35",
        lineWidth: 1, lineStyle: 1, axisLabelVisible: true,
        title: `SL ${fmt(sl)}`,
      });
    } catch { /* price lines not supported */ }
  }

  function closePositionInternal(flippedSide?: "long" | "short", flipPrice?: number, stopHit = false) {
    const pos = positionRef.current;
    if (!pos || !latestPrice) return;
    const exitPrice = flippedSide ? flipPrice! : roundToTick(latestPrice);
    const points = pos.side === "long" ? exitPrice - pos.entryPrice : pos.entryPrice - exitPrice;
    const pnl = pnlFromPoints(points, pos.qty);

    const trade: ClosedTrade = {
      id: crypto.randomUUID(),
      side: pos.side, qty: pos.qty, entryPrice: pos.entryPrice, exitPrice,
      pnl, maxFav: pos.maxFav, maxAdv: pos.maxAdv, time: Date.now(),
      stopLossHit: stopHit, stopPrice: pos.stopLoss,
    };

    clearPriceLines();
    stopLossRef.current = null;

    setBalance(b => {
      const next = b + pnl;
      if (next <= mllRef.current || -dailyPnl >= MAX_DAILY_LOSS) setFailed(true);
      return next;
    });
    setRealizedPnl(r => {
      const next = r + pnl;
      if (next >= PROFIT_TARGET) setPassed(true);
      return next;
    });
    setTrades(prev => [trade, ...prev]);
    setFeedback(buildFeedback(trade));
    setPosition(null);
  }

  function closePositionAtStop(exitPrice: number) {
    const pos = positionRef.current;
    if (!pos) return;
    const points = pos.side === "long" ? exitPrice - pos.entryPrice : pos.entryPrice - exitPrice;
    const pnl = pnlFromPoints(points, pos.qty);

    const trade: ClosedTrade = {
      id: crypto.randomUUID(),
      side: pos.side, qty: pos.qty, entryPrice: pos.entryPrice, exitPrice,
      pnl, maxFav: pos.maxFav, maxAdv: pos.maxAdv, time: Date.now(),
      stopLossHit: true, stopPrice: pos.stopLoss,
    };

    clearPriceLines();
    stopLossRef.current = null;

    setBalance(b => {
      const next = b + pnl;
      if (next <= mllRef.current) setFailed(true);
      return next;
    });
    setRealizedPnl(r => {
      const next = r + pnl;
      if (next >= PROFIT_TARGET) setPassed(true);
      return next;
    });
    setTrades(prev => [trade, ...prev]);
    setFeedback(buildFeedback(trade));
    setPosition(null);
  }

  function closePosition() { closePositionInternal(); }

  function reset() {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setBalance(STARTING_BALANCE);
    setRealizedPnl(0);
    setPosition(null);
    setTrades([]);
    setFeedback(null);
    setFailed(false);
    setPassed(false);
    highWaterMarkRef.current = STARTING_BALANCE;
    setHighWaterMark(STARTING_BALANCE);
    try { localStorage.removeItem(LS_KEY); } catch { /* ignore */ }
    startStreaming(tf);
  }

  const gradeColors: Record<string, string> = { A: "text-green-400", B: "text-blue-400", C: "text-amber-400", D: "text-red-400" };
  const QTYS = [1, 3, 5, 10, 15];
  const canTrade = !failed && !passed && !position;
  const isLong = position?.side === "long";
  const isShort = position?.side === "short";

  return (
    <div className="flex flex-col" style={{ height: "100vh", background: "#0d0d0d", cursor: "default" }}>

      {/* ── Top bar ─────────────────────────────────────────────────────────── */}
      <div className="relative flex items-center gap-0 px-3 py-0 flex-shrink-0 border-b border-[#1a1a1a] overflow-hidden" style={{ height: 44 }}>
        {/* Gold gradient undertone: dark base + gold shimmer */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "#111" }} />
        <div className="absolute inset-0 pointer-events-none" style={{
          background: "linear-gradient(180deg, rgba(212,160,23,0.18) 0%, rgba(212,160,23,0.06) 55%, transparent 100%)",
        }} />

        {/* Back */}
        <Link href="/pro-tools" className="relative flex items-center gap-1.5 text-[11px] font-semibold text-neutral-500 hover:text-white transition-colors mr-4">
          <ChevronLeft className="w-3.5 h-3.5" />
        </Link>

        <Activity className="relative w-3.5 h-3.5 mr-2" style={{ color: "#d4a017" }} />
        <span className="relative text-[12px] font-black tracking-wide mr-4" style={{ color: "#e8bc3a" }}>THE LAB</span>
        <span className="relative text-[10px] text-neutral-600 font-bold px-1.5 py-0.5 rounded bg-neutral-800 mr-4">BETA</span>

        {/* Metrics */}
        <div className="relative flex items-center gap-5">
          <Metric label="BAL" value={`$${fmt(effectiveBalance)}`} warn={effectiveBalance < STARTING_BALANCE * 0.97} />
          <Metric label="MLL" value={`$${fmt(mll)}`} warn={atMll} color={mll >= MLL_LOCK ? "#26a69a" : undefined} />
          <Metric label="RP&L" value={fmtPnl(realizedPnl)} color={realizedPnl >= 0 ? "#26a69a" : "#ef5350"} />
          <Metric label="UP&L" value={fmtPnl(uPnl)} color={uPnl >= 0 ? "#26a69a" : "#ef5350"} />
        </div>

        {/* Combine progress — compact inline bars */}
        <div className="relative flex items-center gap-3 ml-5 pl-5 border-l border-[#2a2a2a]">
          {/* Profit target */}
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[8px] font-bold uppercase tracking-widest text-neutral-600">Target</span>
              <span className="text-[9px] font-bold tabular-nums" style={{ color: realizedPnl >= PROFIT_TARGET ? "#26a69a" : "#e8bc3a" }}>
                ${Math.min(realizedPnl, PROFIT_TARGET).toFixed(0)}/${PROFIT_TARGET / 1000}k
              </span>
            </div>
            <div className="w-20 h-1 rounded-full bg-neutral-800 overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(100, (realizedPnl / PROFIT_TARGET) * 100)}%`, background: realizedPnl >= PROFIT_TARGET ? "#26a69a" : "#e8bc3a" }} />
            </div>
          </div>
          {/* Daily loss */}
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[8px] font-bold uppercase tracking-widest text-neutral-600">D.Loss</span>
              <span className="text-[9px] font-bold tabular-nums" style={{ color: atDailyMax ? "#ef5350" : "#555" }}>
                ${Math.max(0, -dailyPnl).toFixed(0)}/${MAX_DAILY_LOSS / 1000}k
              </span>
            </div>
            <div className="w-20 h-1 rounded-full bg-neutral-800 overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(100, (Math.max(0, -dailyPnl) / MAX_DAILY_LOSS) * 100)}%`, background: atDailyMax ? "#ef5350" : "#555" }} />
            </div>
          </div>
        </div>

        <div className="flex-1" />

        {/* Timeframe picker */}
        <div className="relative flex items-center rounded-lg overflow-hidden border border-[#222] mr-2">
          {TIMEFRAMES.map(t => (
            <button key={t} onClick={() => { if (!position) setTf(t); }}
              className={cn("px-3 py-1.5 text-[11px] font-bold transition-colors",
                t === tf ? "bg-neutral-700 text-white" : "bg-transparent text-neutral-500 hover:text-white"
              )}>
              {t}
            </button>
          ))}
        </div>

        {/* Reset */}
        <button onClick={reset} title="Reset account"
          className="relative flex items-center gap-1.5 text-[11px] text-white/40 hover:text-white border border-[#222] hover:border-white/30 rounded-lg px-2.5 py-1.5 transition-colors">
          <RotateCcw className="w-3 h-3" />
        </button>
      </div>

      {/* ── Status banner ───────────────────────────────────────────────────── */}
      {(failed || passed) && (
        <div className={cn("flex items-center justify-center gap-3 py-2 text-[12px] font-bold flex-shrink-0",
          passed ? "bg-green-900/60 text-green-300 border-b border-green-800" : "bg-red-900/60 text-red-300 border-b border-red-800")}>
          {passed ? "🎯 COMBINE PASSED — Profit target reached! Hit reset to start a new session." : "⚠ ACCOUNT STOPPED — Risk limit breached. Hit reset to try again."}
        </div>
      )}

      {/* ── Main area ───────────────────────────────────────────────────────── */}
      <div className="flex flex-1 min-h-0">

        {/* Chart + drawing overlay */}
        <div
          ref={chartWrapRef}
          className="flex-1 min-w-0 relative select-none"
          style={{ cursor: drawMode === 'hline' ? 'crosshair' : drawMode === 'zone' ? 'cell' : 'default' }}
          onClick={handleChartClick}
          onMouseDown={handleChartMouseDown}
          onMouseUp={handleChartMouseUp}
        >
          {/* Actual chart canvas */}
          <div ref={containerRef} className="absolute inset-0" />

          {/* Zone SVG overlay — stays locked to price levels via RAF */}
          {zoneRects.length > 0 && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
              {zoneRects.map(r => (
                <rect
                  key={r.id}
                  x="0" y={r.y}
                  width="100%" height={Math.max(r.h, 2)}
                  fill="rgba(167,139,250,0.10)"
                  stroke="rgba(167,139,250,0.45)"
                  strokeWidth="1"
                  strokeDasharray="5 3"
                />
              ))}
            </svg>
          )}

          {/* Drawing toolbar — top-left of chart */}
          <div className="absolute top-2 left-2 flex items-center gap-1" style={{ zIndex: 20 }}>
            {/* H-Line */}
            <button
              onClick={e => { e.stopPropagation(); setDrawMode(m => m === 'hline' ? 'none' : 'hline'); }}
              title="Horizontal line"
              className="flex items-center justify-center w-7 h-7 rounded-md border text-[11px] font-bold transition-all"
              style={drawMode === 'hline'
                ? { background: 'rgba(167,139,250,0.2)', borderColor: 'rgba(167,139,250,0.6)', color: '#a78bfa' }
                : { background: 'rgba(0,0,0,0.65)', borderColor: '#444', color: '#ddd' }}>
              —
            </button>
            {/* Zone box */}
            <button
              onClick={e => { e.stopPropagation(); setDrawMode(m => m === 'zone' ? 'none' : 'zone'); }}
              title="Draw zone"
              className="flex items-center justify-center w-7 h-7 rounded-md border text-[10px] font-bold transition-all"
              style={drawMode === 'zone'
                ? { background: 'rgba(167,139,250,0.2)', borderColor: 'rgba(167,139,250,0.6)', color: '#a78bfa' }
                : { background: 'rgba(0,0,0,0.65)', borderColor: '#444', color: '#ddd' }}>
              ▭
            </button>
            {/* Clear all — only show when there's something to clear */}
            {hasDrawings && (
              <button
                onClick={e => { e.stopPropagation(); clearDrawings(); }}
                title="Clear all drawings"
                className="flex items-center justify-center w-7 h-7 rounded-md border text-[10px] font-bold transition-all"
                style={{ background: 'rgba(0,0,0,0.65)', borderColor: '#444', color: '#ddd' }}>
                ✕
              </button>
            )}
            {/* Mode label */}
            {drawMode !== 'none' && (
              <span className="text-[9px] font-bold uppercase tracking-widest px-1.5 py-0.5 rounded ml-1"
                style={{ background: 'rgba(167,139,250,0.15)', color: '#a78bfa' }}>
                {drawMode === 'hline' ? 'Click to place line' : 'Drag to draw zone'}
              </span>
            )}
          </div>
        </div>

        {/* Right panel */}
        <div className="w-[260px] flex-shrink-0 flex flex-col border-l border-[#1a1a1a]" style={{ background: "#111" }}>

          {/* Current price + live DOM quote */}
          <div className="px-3 py-2.5 border-b border-[#1a1a1a]">
            {/* Instrument + last price */}
            <div className="flex items-center justify-between mb-2">
              <span className="text-[9px] font-bold uppercase tracking-widest text-neutral-600">MTC · Micro</span>
              <span className="text-[18px] font-black text-white tabular-nums">{fmt(latestPrice)}</span>
            </div>
            {/* Bid / Ask row */}
            <div className="grid grid-cols-2 gap-1.5">
              {/* Bid */}
              <div className="rounded-md px-2 py-1.5" style={{ background: "rgba(38,166,154,0.08)", border: "1px solid rgba(38,166,154,0.18)" }}>
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[8px] font-bold tracking-widest" style={{ color: "#26a69a" }}>BID</span>
                  <span className="text-[8px] text-neutral-600 tabular-nums">{bidSize}x</span>
                </div>
                <span className="text-[13px] font-black tabular-nums" style={{ color: "#26a69a" }}>{fmt(bid)}</span>
              </div>
              {/* Ask */}
              <div className="rounded-md px-2 py-1.5" style={{ background: "rgba(239,83,80,0.08)", border: "1px solid rgba(239,83,80,0.18)" }}>
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[8px] font-bold tracking-widest" style={{ color: "#ef5350" }}>ASK</span>
                  <span className="text-[8px] text-neutral-600 tabular-nums">{askSize}x</span>
                </div>
                <span className="text-[13px] font-black tabular-nums" style={{ color: "#ef5350" }}>{fmt(ask)}</span>
              </div>
            </div>
          </div>

          {/* Coach's Corner — idle state */}
          {!feedback && !position && <CoachPanel />}

          {/* Feedback panel */}
          {feedback && !position && (
            <div className="mx-3 mt-3 rounded-xl border overflow-hidden flex-shrink-0"
              style={{ borderColor: feedback.pnl >= 0 ? "#1a3a2a" : "#3a1a1a", background: feedback.pnl >= 0 ? "#0d1f16" : "#1f0d0d" }}>
              <div className="px-3 py-2.5 flex items-start gap-2.5">
                <span className={cn("text-[22px] font-black leading-none mt-0.5", gradeColors[feedback.grade])}>{feedback.grade}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-bold text-white leading-tight mb-1">{feedback.headline}</p>
                  <p className="text-[10px] text-neutral-500 leading-relaxed">{feedback.detail}</p>
                </div>
              </div>
              <div className={cn("px-3 py-1.5 text-[10px] font-bold border-t", feedback.pnl >= 0 ? "text-green-400 border-green-900/40" : "text-red-400 border-red-900/40")}>
                {fmtPnl(feedback.pnl)} on this trade
              </div>
            </div>
          )}

          {/* Open position info */}
          {position && (
            <div className="mx-3 mt-3 rounded-xl border border-[#222] overflow-hidden flex-shrink-0" style={{ background: "#0d0d0d" }}>
              <div className="px-3 py-2.5 flex items-center justify-between border-b border-[#1a1a1a]">
                <div className="flex items-center gap-1.5">
                  {isLong ? <TrendingUp className="w-3.5 h-3.5 text-[#26a69a]" /> : <TrendingDown className="w-3.5 h-3.5 text-[#ef5350]" />}
                  <span className={cn("text-[11px] font-black uppercase", isLong ? "text-[#26a69a]" : "text-[#ef5350]")}>
                    {isLong ? "LONG" : "SHORT"} {position.qty}
                  </span>
                </div>
                <span className={cn("text-[13px] font-black tabular-nums", uPnl >= 0 ? "text-[#26a69a]" : "text-[#ef5350]")}>
                  {fmtPnl(uPnl)}
                </span>
              </div>
              <div className="px-3 py-2 grid grid-cols-3 gap-x-1 text-[9px] text-neutral-600">
                <div>Entry<br /><span className="text-[10px] text-neutral-400 font-bold">{fmt(position.entryPrice)}</span></div>
                <div>Current<br /><span className="text-[10px] text-neutral-400 font-bold">{fmt(latestPrice)}</span></div>
                <div>Stop<br /><span className="text-[10px] font-bold" style={{ color: "#ff6b35" }}>{fmt(position.stopLoss)}</span></div>
              </div>
            </div>
          )}

          {/* Trade log */}
          {trades.length > 0 && (
            <div className="px-4 py-3 border-t border-[#1a1a1a] flex-shrink-0 max-h-[120px] overflow-y-auto">
              <p className="text-[9px] font-bold uppercase tracking-widest text-white/40 mb-2">Trade Log</p>
              {trades.slice(0, 8).map(t => (
                <div key={t.id} className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    {t.side === "long"
                      ? <TrendingUp className="w-3 h-3 text-[#00c853]" />
                      : <TrendingDown className="w-3 h-3 text-[#ff1744]" />}
                    <span className="text-[10px] text-white/50">{t.qty} @ {fmt(t.entryPrice)} → {fmt(t.exitPrice)}</span>
                  </div>
                  <span className={cn("text-[10px] font-bold tabular-nums", t.pnl >= 0 ? "text-[#00c853]" : "text-[#ff1744]")}>
                    {fmtPnl(t.pnl)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* ── Order entry ─────────────────────────────────────────────────── */}
          <div className="border-t border-[#1a1a1a] px-4 pt-3 pb-4 flex-shrink-0" style={{ background: "#0d0d0d" }}>
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-[10px] font-bold uppercase tracking-widest text-white">Market Order</p>
              {position && (
                <button onClick={closePosition}
                  className="text-[10px] font-bold text-white/60 hover:text-white border border-[#333] hover:border-white/40 rounded-lg px-2 py-1 transition-colors">
                  Close Position
                </button>
              )}
            </div>

            {/* Stop distance picker (only when no open position) */}
            {!position && (
              <div className="mb-2.5">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] font-bold uppercase tracking-widest" style={{ color: "#ff6b35" }}>Stop Loss</span>
                  <span className="text-[9px] text-neutral-600">{Number.isInteger(stopDist) ? stopDist : stopDist.toFixed(2)}pt risk · SL auto-fires</span>
                </div>
                <div className="flex gap-1">
                  {[0.5, 1, 1.5].map(d => (
                    <button key={d} onClick={() => { setStopDist(d); setUsingCustom(false); }}
                      className="flex-1 h-6 rounded-md text-[10px] font-bold transition-colors border"
                      style={!usingCustom && stopDist === d
                        ? { background: "rgba(255,107,53,0.2)", color: "#ff6b35", borderColor: "rgba(255,107,53,0.5)" }
                        : { background: "transparent", color: "#555", borderColor: "#2a2a2a" }}>
                      {d}pt
                    </button>
                  ))}
                  {/* Custom / open-ended input slot */}
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      inputMode="decimal"
                      placeholder="2"
                      value={customDistStr}
                      onFocus={e => {
                        setUsingCustom(true);
                        const v = parseFloat(customDistStr);
                        if (!isNaN(v) && v > 0) setStopDist(v);
                        e.currentTarget.select();
                      }}
                      onChange={e => {
                        const raw = e.target.value;
                        setCustomDistStr(raw);
                        setUsingCustom(true);
                        const v = parseFloat(raw);
                        if (!isNaN(v) && v > 0) setStopDist(v);
                      }}
                      onBlur={e => {
                        const v = parseFloat(e.target.value);
                        if (isNaN(v) || v <= 0) {
                          setCustomDistStr("2");
                          setStopDist(2);
                        } else {
                          const rounded = Math.round(v * 4) / 4; // nearest 0.25
                          setCustomDistStr(String(rounded));
                          setStopDist(rounded);
                        }
                      }}
                      className="w-full h-6 rounded-md text-[10px] font-bold text-center border bg-transparent outline-none"
                      style={usingCustom
                        ? { color: "#ff6b35", borderColor: "rgba(255,107,53,0.5)", background: "rgba(255,107,53,0.2)" }
                        : { color: "#555", borderColor: "#2a2a2a" }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Qty picker */}
            <div className="flex items-center gap-1.5 mb-3">
              <button onClick={() => setQty(q => Math.max(1, q - 1))}
                className="w-7 h-7 rounded-lg border border-[#2a2a2a] text-white/50 hover:text-white hover:border-white/30 flex items-center justify-center text-sm font-bold transition-colors">
                −
              </button>
              {QTYS.map(q => (
                <button key={q} onClick={() => setQty(q)}
                  className={cn("flex-1 h-7 rounded-lg text-[11px] font-bold transition-colors border",
                    qty === q ? "bg-neutral-700 text-white border-neutral-500" : "border-[#2a2a2a] text-white/50 hover:text-white hover:border-white/30"
                  )}>
                  {q}
                </button>
              ))}
              <button onClick={() => setQty(q => q + 1)}
                className="w-7 h-7 rounded-lg border border-[#2a2a2a] text-white/50 hover:text-white hover:border-white/30 flex items-center justify-center text-sm font-bold transition-colors">
                +
              </button>
            </div>

            {/* Buy / Sell buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => placeOrder("long")}
                disabled={failed || passed || isLong}
                className={cn(
                  "flex-1 py-3 rounded-xl text-[13px] font-black tracking-wide transition-all",
                  isLong
                    ? "border border-[#00c853]/40 cursor-default"
                    : canTrade
                      ? "active:scale-[0.97]"
                      : "cursor-not-allowed opacity-40"
                )}
                style={isLong
                  ? { background: "#0a2a15", color: "#00c853" }
                  : canTrade
                    ? { background: "linear-gradient(135deg,#00c853,#00e676)", color: "#000" }
                    : { background: "#0a2a15", color: "#00c853" }}
              >
                {isLong ? `▲ LONG ${qty}` : `Buy +${qty}`}
              </button>
              <button
                onClick={() => placeOrder("short")}
                disabled={failed || passed || isShort}
                className={cn(
                  "flex-1 py-3 rounded-xl text-[13px] font-black tracking-wide transition-all",
                  isShort
                    ? "border border-[#ff1744]/40 cursor-default"
                    : canTrade
                      ? "active:scale-[0.97]"
                      : "cursor-not-allowed opacity-40"
                )}
                style={isShort
                  ? { background: "#2a0a0f", color: "#ff1744" }
                  : canTrade
                    ? { background: "linear-gradient(135deg,#ff1744,#ff4569)", color: "#fff" }
                    : { background: "#2a0a0f", color: "#ff1744" }}
              >
                {isShort ? `▼ SHORT ${qty}` : `Sell −${qty}`}
              </button>
            </div>

            {position && (
              <button onClick={closePosition}
                className={cn(
                  "mt-2 w-full py-2.5 rounded-xl text-[12px] font-black tracking-wide transition-all border",
                  uPnl >= 0
                    ? "border-[#00c853]/40 text-[#00c853] hover:bg-[#00c853]/10"
                    : "border-[#ff1744]/40 text-[#ff1744] hover:bg-[#ff1744]/10"
                )}>
                Close — {fmtPnl(uPnl)}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Sub-components ────────────────────────────────────────────────────────────
function Metric({ label, value, color, warn }: { label: string; value: string; color?: string; warn?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[9px] font-bold text-neutral-600 uppercase tracking-widest">{label}</span>
      <span
        className={cn("text-[13px] font-black tabular-nums", warn ? "text-red-400" : "text-white")}
        style={color && !warn ? { color } : {}}
      >
        {value}
      </span>
    </div>
  );
}

// ── Coach's Corner ────────────────────────────────────────────────────────────
const COACH_TIPS = [
  { tag: "Discipline", color: "#e8bc3a", tip: "Wait for your setup. The market will always give you another chance. Patience is your edge." },
  { tag: "Risk", color: "#ff6b35", tip: "Risk is the only thing you control. Your entry, size, and stop — own all three before you click." },
  { tag: "Psychology", color: "#a78bfa", tip: "A loss doesn't define you. How you respond to it does. Reset, refocus, re-enter." },
  { tag: "Execution", color: "#38bdf8", tip: "Pre-plan your exit before your entry. If you don't know where you're getting out, you're not ready to get in." },
  { tag: "Discipline", color: "#e8bc3a", tip: "The urge to revenge trade after a loss is your biggest enemy. Step away, review, come back clean." },
  { tag: "Risk", color: "#ff6b35", tip: "Never move your stop loss further away to avoid a loss. Honor the plan you made before emotion kicked in." },
  { tag: "Psychology", color: "#a78bfa", tip: "Confidence comes from consistency, not luck. Trade the same way whether you're up or down." },
  { tag: "Execution", color: "#38bdf8", tip: "Size matters more than entry. A perfect entry with too many contracts is still a bad trade." },
  { tag: "Discipline", color: "#e8bc3a", tip: "If you wouldn't take the trade sober and calm, don't take it frustrated or euphoric." },
  { tag: "Psychology", color: "#a78bfa", tip: "Your job is to execute your process, not predict the market. Focus on what you can control." },
];

function CoachPanel() {
  const [idx, setIdx] = useState(() => Math.floor(Math.random() * COACH_TIPS.length));
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % COACH_TIPS.length);
        setVisible(true);
      }, 400);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const tip = COACH_TIPS[idx];

  return (
    <div className="mx-3 mt-3 flex-shrink-0">
      <div className="rounded-xl border border-[#1e1e1e] overflow-hidden" style={{ background: "#0d0d0d" }}>
        {/* Header */}
        <div className="px-3 py-2 flex items-center gap-2 border-b border-[#1a1a1a]">
          <div className="w-5 h-5 rounded-full flex items-center justify-center text-[10px]" style={{ background: "rgba(212,160,23,0.15)", border: "1px solid rgba(212,160,23,0.3)" }}>
            🎯
          </div>
          <span className="text-[9px] font-black uppercase tracking-widest" style={{ color: "#e8bc3a" }}>Coach's Corner</span>
          <div className="ml-auto px-1.5 py-0.5 rounded text-[8px] font-bold" style={{ background: `${tip.color}18`, color: tip.color }}>
            {tip.tag}
          </div>
        </div>

        {/* Tip */}
        <div className="px-3 py-3" style={{
          opacity: visible ? 1 : 0,
          transition: "opacity 0.4s ease",
        }}>
          <p className="text-[11px] text-white/80 leading-relaxed">{tip.tip}</p>
        </div>

        {/* Dots */}
        <div className="px-3 pb-2.5 flex items-center gap-1">
          {COACH_TIPS.map((_, i) => (
            <button key={i} onClick={() => { setVisible(false); setTimeout(() => { setIdx(i); setVisible(true); }, 300); }}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === idx ? 14 : 5,
                height: 5,
                background: i === idx ? "#e8bc3a" : "#2a2a2a",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function GoalBar({ label, value, target, positive }: { label: string; value: number; target: number; positive: boolean }) {
  const pct = Math.min(1, Math.max(0, value / target));
  const isNearLimit = !positive && pct > 0.6;
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1">
          {positive
            ? <Target className="w-2.5 h-2.5 text-neutral-600" />
            : <AlertTriangle className={cn("w-2.5 h-2.5", isNearLimit ? "text-red-500" : "text-neutral-600")} />}
          <span className="text-[9px] text-neutral-600">{label}</span>
        </div>
        <span className="text-[9px] font-bold text-neutral-400">${fmt(value, 0)} / ${fmt(target, 0)}</span>
      </div>
      <div className="h-1 bg-[#1a1a1a] rounded-full overflow-hidden">
        <div className={cn("h-full rounded-full transition-all duration-300", positive ? "bg-[#26a69a]" : isNearLimit ? "bg-red-500" : "bg-neutral-600")}
          style={{ width: `${pct * 100}%` }} />
      </div>
    </div>
  );
}
