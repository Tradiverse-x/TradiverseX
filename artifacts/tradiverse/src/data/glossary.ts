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
];
