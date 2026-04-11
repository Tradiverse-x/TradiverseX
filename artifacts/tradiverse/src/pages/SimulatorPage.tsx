import { useEffect, useRef, useState, useCallback } from "react";
import { createChart, ColorType, type IChartApi, type ISeriesApi } from "lightweight-charts";
import { TrendingUp, TrendingDown, RefreshCw, ChevronDown, Target, AlertTriangle, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

const API = import.meta.env.BASE_URL.replace(/\/$/, "");

const SYMBOLS = ["SPY", "QQQ", "BTC", "ETH", "ES=F", "NQ=F"];
const INTERVALS = [
  { label: "1D", value: "1d", range: "2y" },
  { label: "1H", value: "1h", range: "3mo" },
  { label: "4H", value: "60m", range: "6mo" },
];

const STARTING_BALANCE = 25000;
const PROFIT_TARGET = STARTING_BALANCE * 0.08;
const MAX_DAILY_LOSS = STARTING_BALANCE * 0.02;
const MAX_DRAWDOWN = STARTING_BALANCE * 0.05;

interface Candle {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

interface Position {
  id: string;
  symbol: string;
  side: "long" | "short";
  size: number;
  entryPrice: number;
  entryTime: number;
}

interface Trade {
  id: string;
  symbol: string;
  side: "long" | "short";
  size: number;
  entryPrice: number;
  exitPrice: number;
  pnl: number;
  time: number;
}

function fmt(n: number, digits = 2) {
  return n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}
function fmtUsd(n: number) {
  return (n >= 0 ? "+" : "") + "$" + fmt(Math.abs(n));
}

export default function SimulatorPage() {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
  const candlesRef = useRef<Candle[]>([]);

  const [symbol, setSymbol] = useState("SPY");
  const [interval, setInterval] = useState(INTERVALS[0]);
  const [candles, setCandles] = useState<Candle[]>([]);
  const [loading, setLoading] = useState(false);
  const [latestPrice, setLatestPrice] = useState<number | null>(null);
  const [currency, setCurrency] = useState("USD");

  const [balance, setBalance] = useState(STARTING_BALANCE);
  const [startOfDayBalance, setStartOfDayBalance] = useState(STARTING_BALANCE);
  const [peakBalance, setPeakBalance] = useState(STARTING_BALANCE);
  const [position, setPosition] = useState<Position | null>(null);
  const [trades, setTrades] = useState<Trade[]>([]);
  const [side, setSide] = useState<"long" | "short">("long");
  const [size, setSize] = useState("1");
  const [showSymbolMenu, setShowSymbolMenu] = useState(false);

  const currentPnl = position && latestPrice
    ? (position.side === "long" ? latestPrice - position.entryPrice : position.entryPrice - latestPrice) * position.size
    : 0;
  const effectiveBalance = balance + currentPnl;
  const totalPnl = effectiveBalance - STARTING_BALANCE;
  const dailyPnl = effectiveBalance - startOfDayBalance;
  const drawdown = effectiveBalance - peakBalance;
  const drawdownPct = ((drawdown / peakBalance) * 100);

  const combineStatus = {
    profit: totalPnl >= PROFIT_TARGET,
    dailyLoss: dailyPnl <= -MAX_DAILY_LOSS,
    drawdown: drawdown <= -MAX_DRAWDOWN,
  };
  const combineFailed = combineStatus.dailyLoss || combineStatus.drawdown;
  const combinePassed = combineStatus.profit && !combineFailed;

  const fetchChart = useCallback(async (sym: string, iv: typeof INTERVALS[0]) => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/api/simulator/chart?symbol=${encodeURIComponent(sym)}&interval=${iv.value}&range=${iv.range}`);
      if (!res.ok) throw new Error("Failed");
      const data = await res.json() as { candles: Candle[]; latestPrice: number; currency: string };
      setCandles(data.candles);
      candlesRef.current = data.candles;
      setLatestPrice(data.latestPrice);
      setCurrency(data.currency);

      if (seriesRef.current) {
        const chartData = data.candles.map(c => ({
          time: c.time as unknown as import("lightweight-charts").Time,
          open: c.open,
          high: c.high,
          low: c.low,
          close: c.close,
        }));
        seriesRef.current.setData(chartData);
        chartRef.current?.timeScale().fitContent();
      }
    } catch {
      // silent fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!chartContainerRef.current) return;
    const container = chartContainerRef.current;

    const chart = createChart(container, {
      width: container.clientWidth,
      height: container.clientHeight,
      layout: {
        background: { type: ColorType.Solid, color: "#0a0a0a" },
        textColor: "#666",
      },
      grid: {
        vertLines: { color: "#111" },
        horzLines: { color: "#111" },
      },
      crosshair: { mode: 1 },
      rightPriceScale: { borderColor: "#222" },
      timeScale: { borderColor: "#222", timeVisible: true, secondsVisible: false },
    });

    const candleSeries = chart.addCandlestickSeries({
      upColor: "#22c55e",
      downColor: "#ef4444",
      borderVisible: false,
      wickUpColor: "#22c55e",
      wickDownColor: "#ef4444",
    });

    chartRef.current = chart;
    seriesRef.current = candleSeries;

    const observer = new ResizeObserver(() => {
      chart.applyOptions({ width: container.clientWidth, height: container.clientHeight });
    });
    observer.observe(container);

    return () => {
      observer.disconnect();
      chart.remove();
    };
  }, []);

  useEffect(() => {
    fetchChart(symbol, interval);
  }, [symbol, interval, fetchChart]);

  function placeOrder() {
    if (!latestPrice || position) return;
    const qty = parseFloat(size);
    if (!qty || qty <= 0) return;

    const now = candles[candles.length - 1]?.time ?? Date.now() / 1000;
    setPosition({
      id: crypto.randomUUID(),
      symbol,
      side,
      size: qty,
      entryPrice: latestPrice,
      entryTime: now,
    });

    // Mark entry on chart
    if (seriesRef.current) {
      seriesRef.current.createPriceLine({
        price: latestPrice,
        color: side === "long" ? "#22c55e" : "#ef4444",
        lineWidth: 1,
        lineStyle: 2,
        axisLabelVisible: true,
        title: `${side === "long" ? "BUY" : "SELL"} @ ${fmt(latestPrice)}`,
      });
    }
  }

  function closePosition() {
    if (!position || !latestPrice) return;
    const pnl = (position.side === "long"
      ? latestPrice - position.entryPrice
      : position.entryPrice - latestPrice) * position.size;

    const newBalance = balance + pnl;
    setBalance(newBalance);
    if (newBalance > peakBalance) setPeakBalance(newBalance);

    setTrades(prev => [{
      id: position.id,
      symbol: position.symbol,
      side: position.side,
      size: position.size,
      entryPrice: position.entryPrice,
      exitPrice: latestPrice,
      pnl,
      time: Date.now(),
    }, ...prev]);
    setPosition(null);

    if (seriesRef.current && candles.length > 0) {
      const chartData = candles.map(c => ({
        time: c.time as unknown as import("lightweight-charts").Time,
        open: c.open, high: c.high, low: c.low, close: c.close,
      }));
      seriesRef.current.setData(chartData);
    }
  }

  function resetAccount() {
    setBalance(STARTING_BALANCE);
    setStartOfDayBalance(STARTING_BALANCE);
    setPeakBalance(STARTING_BALANCE);
    setPosition(null);
    setTrades([]);
    if (seriesRef.current && candles.length > 0) {
      const chartData = candles.map(c => ({
        time: c.time as unknown as import("lightweight-charts").Time,
        open: c.open, high: c.high, low: c.low, close: c.close,
      }));
      seriesRef.current.setData(chartData);
    }
  }

  return (
    <div className="flex flex-col bg-neutral-950" style={{ height: "100vh" }}>
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 py-2.5 bg-neutral-900 border-b border-neutral-800 flex-shrink-0">
        <Activity className="w-4 h-4 text-neutral-400" />
        <span className="text-xs font-bold text-white uppercase tracking-widest">Paper Trading Simulator</span>
        <div className="flex-1" />

        {/* Symbol picker */}
        <div className="relative">
          <button
            onClick={() => setShowSymbolMenu(v => !v)}
            className="flex items-center gap-1.5 bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors"
          >
            {symbol} <ChevronDown className="w-3 h-3" />
          </button>
          {showSymbolMenu && (
            <div className="absolute top-full left-0 mt-1 bg-neutral-800 border border-neutral-700 rounded-xl overflow-hidden z-50 shadow-xl">
              {SYMBOLS.map(s => (
                <button key={s} onClick={() => { setSymbol(s); setShowSymbolMenu(false); }}
                  className={cn("block w-full text-left px-4 py-2 text-xs font-bold hover:bg-neutral-700 transition-colors",
                    s === symbol ? "text-white" : "text-neutral-300"
                  )}>
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Interval picker */}
        <div className="flex bg-neutral-800 rounded-lg overflow-hidden">
          {INTERVALS.map(iv => (
            <button key={iv.value}
              onClick={() => setInterval(iv)}
              className={cn("px-3 py-1.5 text-xs font-bold transition-colors",
                iv.value === interval.value ? "bg-neutral-600 text-white" : "text-neutral-400 hover:text-white"
              )}>
              {iv.label}
            </button>
          ))}
        </div>

        <button onClick={() => fetchChart(symbol, interval)}
          className="flex items-center gap-1 text-neutral-400 hover:text-white transition-colors">
          <RefreshCw className={cn("w-3.5 h-3.5", loading && "animate-spin")} />
        </button>

        {latestPrice && (
          <div className="text-xs font-bold text-white">
            {latestPrice && `$${fmt(latestPrice)}`}
            <span className="text-neutral-500 ml-1 text-[10px]">{currency}</span>
          </div>
        )}
      </div>

      {/* Combine status bar */}
      {(combinePassed || combineFailed) && (
        <div className={cn("px-4 py-2 text-center text-xs font-bold flex-shrink-0",
          combinePassed ? "bg-green-900 text-green-300" : "bg-red-900 text-red-300"
        )}>
          {combinePassed ? "COMBINE PASSED — Profit target reached! Well done." : "COMBINE FAILED — You have breached a risk limit. Reset to try again."}
        </div>
      )}

      {/* Main: chart + panel */}
      <div className="flex flex-1 min-h-0">
        {/* Chart */}
        <div ref={chartContainerRef} className="flex-1 min-w-0" />

        {/* Right panel */}
        <div className="w-64 flex-shrink-0 bg-neutral-900 border-l border-neutral-800 flex flex-col overflow-y-auto">

          {/* Account stats */}
          <div className="px-4 py-3 border-b border-neutral-800">
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-2">Account</p>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-neutral-400">Balance</span>
              <span className="text-xs font-bold text-white">${fmt(effectiveBalance)}</span>
            </div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-neutral-400">Total P&L</span>
              <span className={cn("text-xs font-bold", totalPnl >= 0 ? "text-green-400" : "text-red-400")}>
                {fmtUsd(totalPnl)}
              </span>
            </div>
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs text-neutral-400">Daily P&L</span>
              <span className={cn("text-xs font-bold", dailyPnl >= 0 ? "text-green-400" : "text-red-400")}>
                {fmtUsd(dailyPnl)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-neutral-400">Drawdown</span>
              <span className={cn("text-xs font-bold", drawdown >= -MAX_DRAWDOWN * 0.5 ? "text-neutral-300" : "text-red-400")}>
                {drawdownPct.toFixed(1)}%
              </span>
            </div>
          </div>

          {/* Combine goals */}
          <div className="px-4 py-3 border-b border-neutral-800">
            <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-2">Combine Goals</p>
            <CombineGoal
              icon={Target}
              label="Profit Target"
              value={`$${fmt(totalPnl < 0 ? 0 : totalPnl)} / $${fmt(PROFIT_TARGET)}`}
              progress={Math.min(1, Math.max(0, totalPnl / PROFIT_TARGET))}
              color="green"
              good={!combineFailed}
            />
            <div className="h-2" />
            <CombineGoal
              icon={AlertTriangle}
              label="Max Daily Loss"
              value={`$${fmt(Math.abs(Math.min(0, dailyPnl)))} / $${fmt(MAX_DAILY_LOSS)}`}
              progress={Math.min(1, Math.max(0, -dailyPnl / MAX_DAILY_LOSS))}
              color="red"
              good={!combineStatus.dailyLoss}
            />
            <div className="h-2" />
            <CombineGoal
              icon={AlertTriangle}
              label="Max Drawdown"
              value={`${Math.abs(Math.min(0, drawdownPct)).toFixed(1)}% / 5%`}
              progress={Math.min(1, Math.max(0, -drawdown / MAX_DRAWDOWN))}
              color="red"
              good={!combineStatus.drawdown}
            />
          </div>

          {/* Open position */}
          {position && (
            <div className="px-4 py-3 border-b border-neutral-800">
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-2">Open Position</p>
              <div className="bg-neutral-800 rounded-xl p-3">
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-1.5">
                    {position.side === "long"
                      ? <TrendingUp className="w-3.5 h-3.5 text-green-400" />
                      : <TrendingDown className="w-3.5 h-3.5 text-red-400" />}
                    <span className="text-xs font-bold text-white uppercase">{position.side}</span>
                    <span className="text-xs text-neutral-400">{position.symbol}</span>
                  </div>
                  <span className={cn("text-xs font-bold", currentPnl >= 0 ? "text-green-400" : "text-red-400")}>
                    {fmtUsd(currentPnl)}
                  </span>
                </div>
                <div className="text-[10px] text-neutral-500">
                  {position.size} unit{position.size !== 1 ? "s" : ""} @ ${fmt(position.entryPrice)}
                </div>
                <button
                  onClick={closePosition}
                  className={cn("mt-2.5 w-full text-xs font-bold py-1.5 rounded-lg transition-colors",
                    currentPnl >= 0
                      ? "bg-green-600 hover:bg-green-500 text-white"
                      : "bg-red-600 hover:bg-red-500 text-white"
                  )}>
                  Close — {fmtUsd(currentPnl)}
                </button>
              </div>
            </div>
          )}

          {/* Order entry */}
          {!position && (
            <div className="px-4 py-3 border-b border-neutral-800">
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-2">New Order</p>
              <div className="flex rounded-xl overflow-hidden mb-3 border border-neutral-700">
                <button
                  onClick={() => setSide("long")}
                  className={cn("flex-1 flex items-center justify-center gap-1 py-2 text-xs font-bold transition-colors",
                    side === "long" ? "bg-green-700 text-white" : "bg-neutral-800 text-neutral-400 hover:text-white"
                  )}>
                  <TrendingUp className="w-3.5 h-3.5" /> Buy
                </button>
                <button
                  onClick={() => setSide("short")}
                  className={cn("flex-1 flex items-center justify-center gap-1 py-2 text-xs font-bold transition-colors",
                    side === "short" ? "bg-red-700 text-white" : "bg-neutral-800 text-neutral-400 hover:text-white"
                  )}>
                  <TrendingDown className="w-3.5 h-3.5" /> Sell
                </button>
              </div>

              <div className="mb-3">
                <label className="text-[10px] text-neutral-500 font-semibold mb-1 block">Units / Contracts</label>
                <input
                  type="number"
                  value={size}
                  onChange={e => setSize(e.target.value)}
                  min="0.01"
                  step="1"
                  className="w-full bg-neutral-800 border border-neutral-700 text-white text-sm font-bold rounded-lg px-3 py-2 focus:outline-none focus:border-neutral-500"
                />
              </div>

              {latestPrice && parseFloat(size) > 0 && (
                <div className="text-[10px] text-neutral-500 mb-2">
                  Notional: ${fmt(latestPrice * parseFloat(size))}
                </div>
              )}

              <button
                onClick={placeOrder}
                disabled={!latestPrice || combineFailed || loading}
                className={cn(
                  "w-full text-xs font-bold py-2.5 rounded-xl transition-colors",
                  side === "long"
                    ? "bg-green-600 hover:bg-green-500 disabled:bg-neutral-700 text-white disabled:text-neutral-500"
                    : "bg-red-600 hover:bg-red-500 disabled:bg-neutral-700 text-white disabled:text-neutral-500"
                )}>
                {side === "long" ? "Place Buy Order" : "Place Sell Order"}
              </button>
            </div>
          )}

          {/* Trade log */}
          {trades.length > 0 && (
            <div className="px-4 py-3 border-b border-neutral-800 flex-1">
              <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500 mb-2">Trade Log</p>
              <div className="space-y-1.5">
                {trades.slice(0, 10).map(t => (
                  <div key={t.id} className="flex items-center justify-between text-[10px]">
                    <div className="flex items-center gap-1">
                      {t.side === "long"
                        ? <TrendingUp className="w-3 h-3 text-green-400" />
                        : <TrendingDown className="w-3 h-3 text-red-400" />}
                      <span className="text-neutral-400">{t.symbol}</span>
                    </div>
                    <span className={cn("font-bold", t.pnl >= 0 ? "text-green-400" : "text-red-400")}>
                      {fmtUsd(t.pnl)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reset button */}
          <div className="px-4 py-3 mt-auto">
            <button
              onClick={resetAccount}
              className="w-full text-[10px] font-bold uppercase tracking-widest text-neutral-500 hover:text-white border border-neutral-800 hover:border-neutral-600 rounded-xl py-2 transition-colors"
            >
              Reset Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CombineGoal({
  icon: Icon, label, value, progress, color, good,
}: {
  icon: typeof Target;
  label: string;
  value: string;
  progress: number;
  color: "green" | "red";
  good: boolean;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <div className="flex items-center gap-1">
          <Icon className={cn("w-3 h-3", good ? "text-neutral-500" : color === "red" ? "text-red-400" : "text-green-400")} />
          <span className="text-[10px] text-neutral-500">{label}</span>
        </div>
        <span className="text-[10px] font-bold text-neutral-300">{value}</span>
      </div>
      <div className="h-1 bg-neutral-800 rounded-full overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all", color === "green" ? "bg-green-500" : "bg-red-500")}
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </div>
  );
}
