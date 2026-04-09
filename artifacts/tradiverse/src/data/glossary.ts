export interface GlossaryTerm {
  term: string;
  definition: string;
  category: string;
}

export const glossaryTerms: GlossaryTerm[] = [
  {
    term: "Ask",
    definition: "The lowest price a seller is willing to accept for an asset. When you buy at market, you pay the ask price. Also called the offer price.",
    category: "Order Types",
  },
  {
    term: "Bid",
    definition: "The highest price a buyer is willing to pay for an asset. When you sell at market, you receive the bid price. The difference between bid and ask is the spread.",
    category: "Order Types",
  },
  {
    term: "Support",
    definition: "A price level where buying interest is historically strong enough to prevent further price decline. Acts as a floor for price action and is a key level in technical analysis.",
    category: "Technical Analysis",
  },
  {
    term: "Resistance",
    definition: "A price level where selling pressure historically prevents price from rising further. Acts as a ceiling, and a breakout above resistance is often a bullish signal.",
    category: "Technical Analysis",
  },
  {
    term: "Trend",
    definition: "The general direction in which an asset's price is moving. An uptrend shows higher highs and higher lows; a downtrend shows lower highs and lower lows; a sideways trend shows consolidation.",
    category: "Market Concepts",
  },
  {
    term: "Volatility",
    definition: "A measure of how much an asset's price fluctuates over time. High volatility means large, rapid price swings; low volatility means more stable, gradual price movement. Options traders and risk managers study volatility closely.",
    category: "Market Concepts",
  },
  {
    term: "Risk to Reward",
    definition: "A ratio comparing the potential profit of a trade to the potential loss. A 1:2 risk-to-reward means risking $1 to target $2 in profit. Higher ratios allow profitability with lower win rates.",
    category: "Risk Management",
  },
  {
    term: "Market Structure",
    definition: "The pattern of swing highs and swing lows that reveals the underlying trend. Uptrends create higher highs and higher lows; downtrends create lower highs and lower lows. Breaks of structure signal potential trend changes.",
    category: "Technical Analysis",
  },
  {
    term: "Liquidity",
    definition: "The ease with which an asset can be bought or sold without significantly impacting its price. Highly liquid markets (like major forex pairs) have tight spreads and high volume. Illiquid markets can have large slippage.",
    category: "Market Concepts",
  },
  {
    term: "Spread",
    definition: "The difference between the bid price and the ask price. The spread represents the cost of trading. Tighter spreads mean lower transaction costs. Major currency pairs like EUR/USD typically have very tight spreads.",
    category: "Order Types",
  },
  {
    term: "Drawdown",
    definition: "The decline from a peak to a trough in an account's value during a specific period. A 20% drawdown means the account fell 20% from its highest point. Managing maximum drawdown is critical for long-term survival.",
    category: "Risk Management",
  },
  {
    term: "Stop Loss",
    definition: "A pre-set order to automatically close a position at a specified price to limit losses. An essential risk management tool that removes emotional decision-making from losing trades.",
    category: "Risk Management",
  },
  {
    term: "Take Profit",
    definition: "A pre-set order that automatically closes a position when a target profit level is reached. Locks in gains without requiring the trader to monitor the position continuously.",
    category: "Order Types",
  },
  {
    term: "Leverage",
    definition: "Using borrowed capital to increase the size of a position beyond what your own capital would allow. Leverage amplifies both gains and losses. A 10:1 leverage on a $1,000 account controls a $10,000 position.",
    category: "Risk Management",
  },
  {
    term: "Pip",
    definition: "The smallest standardized price movement in forex. For most currency pairs, 1 pip equals 0.0001 of the quoted price. For example, EUR/USD moving from 1.1050 to 1.1051 is a 1-pip move.",
    category: "Market Concepts",
  },
  {
    term: "Candlestick",
    definition: "A chart element that shows the open, high, low, and close prices for a specific time period. The body shows open vs. close; the wicks show the session's extremes. Green/white bodies are bullish; red/black bodies are bearish.",
    category: "Technical Analysis",
  },
  {
    term: "Moving Average",
    definition: "A technical indicator that smooths price data by calculating the average price over a specified number of periods. Used to identify trend direction and dynamic support/resistance levels.",
    category: "Technical Analysis",
  },
  {
    term: "Supply Zone",
    definition: "A price area where significant selling pressure previously emerged, causing price to fall sharply. When price returns to a supply zone, traders anticipate renewed selling. Similar to resistance but often wider and more nuanced.",
    category: "Technical Analysis",
  },
  {
    term: "Demand Zone",
    definition: "A price area where significant buying interest previously emerged, causing price to rise sharply. When price returns to a demand zone, traders anticipate renewed buying. Similar to support but often wider and more nuanced.",
    category: "Technical Analysis",
  },
  {
    term: "Position Sizing",
    definition: "The process of determining how many units of an asset to buy or sell based on your account size and risk tolerance. Proper position sizing ensures that no single trade can cause catastrophic damage to your account.",
    category: "Risk Management",
  },
  {
    term: "RSI (Relative Strength Index)",
    definition: "A momentum oscillator that measures the speed and change of price movements on a scale of 0 to 100. Readings above 70 suggest overbought conditions; below 30 suggest oversold. Also used to spot bullish and bearish divergence.",
    category: "Indicators",
  },
  {
    term: "Overbought",
    definition: "A market condition where an asset has risen too far, too fast, and may be due for a pullback or correction. RSI above 70 and price well outside Bollinger Bands are common overbought signals. Not a guaranteed reversal — price can stay overbought in strong trends.",
    category: "Indicators",
  },
  {
    term: "Oversold",
    definition: "A market condition where an asset has fallen too far, too fast, and may be due for a bounce. RSI below 30 is a classic oversold reading. Like overbought, it's a warning signal rather than a guarantee of reversal.",
    category: "Indicators",
  },
  {
    term: "Divergence",
    definition: "When price and a momentum indicator (like RSI or MACD) move in opposite directions. Bullish divergence: price makes a lower low but the indicator makes a higher low — hidden strength. Bearish divergence: price makes a higher high but the indicator makes a lower high — fading momentum. A leading reversal signal.",
    category: "Indicators",
  },
  {
    term: "MACD",
    definition: "Moving Average Convergence Divergence — an indicator showing the difference between the 12-period and 26-period EMA, along with a 9-period signal line. Used to identify trend direction, momentum, signal line crossovers, and divergence patterns.",
    category: "Indicators",
  },
  {
    term: "Signal Line",
    definition: "In MACD, the signal line is the 9-period EMA of the MACD line itself. When MACD crosses above the signal line it's bullish; crossing below is bearish. Signal line crossovers are one of the most common MACD trading signals.",
    category: "Indicators",
  },
  {
    term: "MACD Histogram",
    definition: "A bar chart showing the difference between the MACD line and its signal line. Growing histogram bars = increasing momentum; shrinking bars = fading momentum. The histogram often changes direction before the MACD crossover itself.",
    category: "Indicators",
  },
  {
    term: "Bollinger Bands",
    definition: "Three lines plotted around price: a 20-period SMA (middle), an upper band (2 standard deviations above), and a lower band (2 standard deviations below). Bands widen in volatile markets and contract in quiet markets. Used to identify breakouts, squeeze setups, and mean-reversion opportunities.",
    category: "Indicators",
  },
  {
    term: "Bollinger Band Squeeze",
    definition: "Occurs when Bollinger Bands narrow to their tightest point, indicating compressed volatility. Often precedes a large directional move in either direction. Traders watch for price to break out of the bands to determine direction after a squeeze.",
    category: "Indicators",
  },
  {
    term: "Standard Deviation",
    definition: "A statistical measure of how spread out values are from their average. In Bollinger Bands, the upper and lower bands are set 2 standard deviations from the middle band. Higher standard deviation = greater price volatility.",
    category: "Market Concepts",
  },
  {
    term: "Fibonacci Retracement",
    definition: "A technical tool using key Fibonacci ratios (23.6%, 38.2%, 50%, 61.8%, 78.6%) to identify potential support and resistance levels within a price move. Drawn from swing low to swing high in an uptrend to find likely pullback reversal zones.",
    category: "Technical Analysis",
  },
  {
    term: "Golden Ratio",
    definition: "The 61.8% Fibonacci level, derived from dividing a Fibonacci number by the next one in the sequence. Considered the most important Fibonacci retracement level in technical analysis — price frequently reverses at this level during healthy trend pullbacks.",
    category: "Technical Analysis",
  },
  {
    term: "Confluence",
    definition: "The alignment of multiple technical signals or factors at the same price level, significantly increasing its importance. Example: a 61.8% Fibonacci level that also coincides with a prior support and the 200 EMA. More confluence = stronger trading zone.",
    category: "Technical Analysis",
  },
  {
    term: "Volume",
    definition: "The total number of shares, contracts, or units traded in a given period. Volume confirms the conviction behind price moves. High volume on a breakout is bullish confirmation; low volume on a breakout raises doubts. One of the most fundamental data points in trading.",
    category: "Market Concepts",
  },
  {
    term: "Volume Climax",
    definition: "An extreme spike in volume that typically marks a turning point. A buying climax: a surge to new highs on massive volume that then reverses. A selling climax (capitulation): a sharp decline on extreme volume followed by a bounce. Both signal emotional extremes and potential reversals.",
    category: "Market Concepts",
  },
  {
    term: "Price Action",
    definition: "The study and interpretation of raw price movement on a chart without the use of lagging indicators. Price action traders read candlestick patterns, structure, and momentum directly. Methods include pin bars, inside bars, failure swings, and key level reactions.",
    category: "Technical Analysis",
  },
  {
    term: "Pin Bar",
    definition: "A single candlestick with a small body and a long wick in one direction. The wick shows price rejection. A bullish pin bar (long lower wick) at support signals buyers rejected lower prices. A bearish pin bar (long upper wick) at resistance signals sellers rejected higher prices.",
    category: "Technical Analysis",
  },
  {
    term: "Inside Bar",
    definition: "A candlestick whose entire range (high to low) is within the range of the previous candle. Represents compressed volatility and a pause in momentum. A breakout from an inside bar in the trend direction is a common price action entry signal.",
    category: "Technical Analysis",
  },
  {
    term: "Failure Swing",
    definition: "A price action signal where price fails to make a new extreme (high or low in the trend direction) and then reverses through the last swing point. A bearish failure swing in an uptrend (fails to make new high, breaks last swing low) is an early trend reversal warning.",
    category: "Technical Analysis",
  },
  {
    term: "Tick",
    definition: "The smallest possible price movement a futures contract can make. Each futures instrument has a defined tick size and tick value. For example, the MES (Micro E-mini S&P 500) has a tick size of 0.25 points and each tick is worth $1.25. The ES has the same tick size but each tick is worth $12.50. Ticks are how traders measure precise entry and exit precision in futures markets.",
    category: "Futures",
  },
  {
    term: "Point",
    definition: "A full unit of price movement in a futures contract, made up of multiple ticks. For the ES and MES, 1 point = 4 ticks. The ES is worth $50 per point; the MES is worth $5 per point. Traders use points to measure profit targets and stop losses — for example, 'I'm targeting 10 points' means a $500 gain on 1 ES contract or $50 on 1 MES contract.",
    category: "Futures",
  },
];
