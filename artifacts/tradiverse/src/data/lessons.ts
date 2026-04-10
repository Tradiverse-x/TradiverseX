export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  duration: string;
  explanation: string;
  concepts: { title: string; body: string }[];
  example: string;
  questions: QuizQuestion[];
}

export const lessons: Lesson[] = [
  {
    id: "basic-chart-analysis",
    title: "Basic Chart Analysis",
    description: "Understand how to read price charts, identify patterns, and interpret candlestick formations for smarter trading decisions.",
    difficulty: "Beginner",
    duration: "8 min",
    explanation:
      "Chart analysis is the foundation of technical trading. Price charts visually represent a market's historical movement, enabling traders to identify trends, reversals, and opportunities. Learning to read charts transforms raw price data into actionable insight.",
    concepts: [
      {
        title: "Types of Charts",
        body: "The three most common chart types are line charts (connecting closing prices), bar charts (showing open, high, low, close), and candlestick charts. Candlesticks are the most widely used because each candle tells a complete story: the body shows open vs. close, while the wicks show the session's extremes.",
      },
      {
        title: "Candlestick Anatomy",
        body: "A green (bullish) candle closes higher than it opens. A red (bearish) candle closes lower than it opens. The upper wick extends to the session high; the lower wick extends to the session low. A long body suggests strong momentum; a short body or doji indicates indecision.",
      },
      {
        title: "Timeframes",
        body: "Charts are viewable across many timeframes — 1 minute to monthly. Shorter timeframes (1m, 5m) show noise and micro-movements; longer timeframes (daily, weekly) reveal macro trends. Traders often use multiple timeframes to align their bias before entering a trade.",
      },
    ],
    example:
      "You're looking at a 4-hour ETH/USD chart. You notice three consecutive green candles with long bodies and short wicks — strong bullish momentum. The following candle is a small doji. This suggests the buyers are losing steam. A seasoned trader might watch for a red candle confirmation before considering a short entry.",
    questions: [
      {
        question: "What does a green candlestick body represent?",
        options: [
          "The price closed lower than it opened",
          "The price closed higher than it opened",
          "The price didn't change",
          "The volume was high",
        ],
        correctIndex: 1,
        explanation: "A green (bullish) candle means the closing price was higher than the opening price during that period.",
      },
      {
        question: "What does the upper wick of a candlestick represent?",
        options: [
          "The opening price",
          "The closing price",
          "The highest price reached in that session",
          "The average price",
        ],
        correctIndex: 2,
        explanation: "The upper wick (shadow) extends from the top of the candle body to the session high.",
      },
      {
        question: "Which timeframe is best for identifying long-term trends?",
        options: ["1-minute", "5-minute", "1-hour", "Daily or weekly"],
        correctIndex: 3,
        explanation: "Daily and weekly charts filter out short-term noise and show broader market trends clearly.",
      },
      {
        question: "A doji candlestick typically signals:",
        options: ["Strong bullish momentum", "Strong bearish momentum", "Indecision between buyers and sellers", "A confirmed reversal"],
        correctIndex: 2,
        explanation: "A doji forms when open and close are nearly identical, signaling equilibrium and indecision in the market.",
      },
      {
        question: "What is the main advantage of candlestick charts over line charts?",
        options: [
          "They are easier to read",
          "They only show closing prices",
          "They show open, high, low, and close in one visual",
          "They require less data",
        ],
        correctIndex: 2,
        explanation: "Candlestick charts convey four data points per session — open, high, low, and close — making them far more informative than simple line charts.",
      },
    ],
  },
  {
    id: "moving-averages",
    title: "Moving Averages",
    description: "Master moving averages to identify trends, generate trade signals, and smooth out noisy price action.",
    difficulty: "Intermediate",
    duration: "10 min",
    explanation:
      "Moving averages are among the most widely used technical indicators. They smooth price data into a single flowing line, making trend direction easier to read. Traders use them to identify the direction of the trend, dynamic support/resistance levels, and potential entry or exit signals.",
    concepts: [
      {
        title: "Simple Moving Average (SMA)",
        body: "The SMA calculates the average closing price over a defined number of periods. A 20 SMA adds the last 20 closes and divides by 20. It reacts slowly to price changes, making it useful for longer-term trend identification. However, it gives equal weight to all periods.",
      },
      {
        title: "Exponential Moving Average (EMA)",
        body: "The EMA gives more weight to recent price data, making it faster to react to new information. A 9 EMA moves closer to current price than a 9 SMA. Short-term traders often prefer EMAs for their responsiveness.",
      },
      {
        title: "Golden Cross & Death Cross",
        body: "A Golden Cross occurs when a shorter MA crosses above a longer MA (e.g., 50 EMA crosses above 200 EMA) — a bullish signal. A Death Cross is the opposite: the short MA crosses below the long MA — a bearish signal. These are lagging signals, but they're closely watched by institutions.",
      },
    ],
    example:
      "BTC/USD is trading at $45,000. The 50 EMA is at $44,200 and the 200 EMA is at $42,000. Price is above both MAs, and the 50 just crossed above the 200 (Golden Cross). This signals a bullish environment. A trader might look for a pullback to the 50 EMA as a buying opportunity.",
    questions: [
      {
        question: "What does a Simple Moving Average (SMA) calculate?",
        options: [
          "The weighted average giving more weight to recent prices",
          "The average closing price over a specified number of periods",
          "The difference between the highest and lowest prices",
          "The price momentum over time",
        ],
        correctIndex: 1,
        explanation: "The SMA takes the sum of closing prices over N periods and divides by N, giving equal weight to each period.",
      },
      {
        question: "Which moving average reacts faster to recent price changes?",
        options: ["Simple Moving Average (SMA)", "Exponential Moving Average (EMA)", "Both react equally fast", "Neither reacts to price changes"],
        correctIndex: 1,
        explanation: "The EMA applies more weight to recent data, making it faster to respond to new price movements compared to the SMA.",
      },
      {
        question: "A Golden Cross occurs when:",
        options: [
          "The price crosses above the moving average",
          "The 50 EMA crosses below the 200 EMA",
          "The 50 EMA crosses above the 200 EMA",
          "Two resistance levels converge",
        ],
        correctIndex: 2,
        explanation: "A Golden Cross is a bullish signal where the shorter-period MA (e.g., 50) crosses above the longer-period MA (e.g., 200).",
      },
      {
        question: "Moving averages are primarily used to:",
        options: ["Predict exact price targets", "Smooth price data and identify trend direction", "Measure trading volume", "Calculate profit and loss"],
        correctIndex: 1,
        explanation: "Moving averages smooth out price data to help traders identify the direction and strength of a trend.",
      },
      {
        question: "Price trading above both the 50 and 200 EMA typically indicates:",
        options: ["A bearish trend", "A neutral market", "A bullish trend", "High volatility"],
        correctIndex: 2,
        explanation: "When price is above key moving averages, it suggests buyers are in control and the overall trend is bullish.",
      },
    ],
  },
  {
    id: "support-and-resistance",
    title: "Support and Resistance",
    description: "Learn to identify key price levels where the market repeatedly reverses or stalls — the backbone of technical analysis.",
    difficulty: "Beginner",
    duration: "7 min",
    explanation:
      "Support and resistance are horizontal price levels where buying or selling pressure has historically been significant. These levels act as floors and ceilings for price action. Understanding them helps traders time entries, set stop losses, and identify profit targets.",
    concepts: [
      {
        title: "Support Levels",
        body: "A support level is a price where buying interest is strong enough to prevent further decline. Think of it as a floor. When price approaches support, buyers tend to step in. The more times a level has held, the stronger the support. A break below support often signals further downside.",
      },
      {
        title: "Resistance Levels",
        body: "Resistance is the opposite — a price ceiling where selling pressure prevents price from rising further. When price approaches resistance, sellers become active. A convincing break above resistance often leads to a strong upward move as sellers exit and buyers rush in.",
      },
      {
        title: "Role Reversal",
        body: "When a support level breaks, it often becomes resistance (and vice versa). This is called role reversal. For example, if price was repeatedly supported at $100 and then breaks below it, that $100 level will now likely act as resistance on any bounce. This concept is extremely reliable.",
      },
    ],
    example:
      "EUR/USD has bounced off 1.0800 three times in the past month. This makes 1.0800 a strong support. Price is currently at 1.0850 and declining. A trader anticipating the bounce might place a buy order near 1.0810 with a stop loss below 1.0780, targeting 1.0950 resistance.",
    questions: [
      {
        question: "What is a support level?",
        options: [
          "A price where selling pressure dominates",
          "A price where buying interest historically prevents further decline",
          "The all-time high of an asset",
          "A moving average line",
        ],
        correctIndex: 1,
        explanation: "Support is a price floor where buyers have consistently stepped in to halt downward moves.",
      },
      {
        question: "What typically happens when a strong support level breaks?",
        options: [
          "The price immediately recovers",
          "It often becomes a resistance level (role reversal)",
          "Nothing significant happens",
          "The level disappears",
        ],
        correctIndex: 1,
        explanation: "Role reversal is a well-documented phenomenon — broken support becomes resistance on subsequent bounces.",
      },
      {
        question: "What does it mean when resistance is 'broken'?",
        options: [
          "Price fell below the resistance level",
          "The resistance level was tested and held",
          "Price moved convincingly above the resistance level",
          "The market closed below resistance",
        ],
        correctIndex: 2,
        explanation: "A break of resistance means price moved definitively above the level, often signaling further upside momentum.",
      },
      {
        question: "Why is a support level that has been tested multiple times considered stronger?",
        options: [
          "Because the market has forgotten about it",
          "Because each successful test shows buyers consistently defend it",
          "Because it's close to the current price",
          "Because it was set by market makers",
        ],
        correctIndex: 1,
        explanation: "Multiple successful tests of a level confirm strong buying interest at that price, making it more significant.",
      },
    ],
  },
  {
    id: "trading-psychology",
    title: "Trading Psychology",
    description: "Discover why discipline and emotional control are just as critical as technical skill — the mental edge that separates consistent traders.",
    difficulty: "Intermediate",
    duration: "9 min",
    explanation:
      "Trading psychology is arguably the most important and most overlooked aspect of trading. Even a trader with a statistically sound strategy will fail if they cannot control their emotions. Fear, greed, overconfidence, and revenge trading destroy more accounts than bad strategies ever will.",
    concepts: [
      {
        title: "Fear and Greed",
        body: "Fear causes traders to exit winning positions too early or avoid entering valid setups. Greed leads to holding positions too long, overtrading, or risking too much. Both emotions are natural — great traders acknowledge them and act according to their plan regardless.",
      },
      {
        title: "Revenge Trading",
        body: "After a losing trade, many traders feel compelled to immediately recover their losses by entering another trade — often with more size. This is revenge trading. It bypasses rational analysis and is driven by emotion. Revenge trading almost always leads to deeper losses.",
      },
      {
        title: "Discipline and Process",
        body: "Successful traders follow a written trading plan that defines entry criteria, risk per trade, and exit strategy. They don't deviate based on emotion. By focusing on the process rather than outcome of any single trade, they allow their edge to play out over hundreds of trades.",
      },
    ],
    example:
      "A trader enters a gold long at $2,000 targeting $2,050 with a stop at $1,985. The trade moves to $2,035 then reverses to $2,020. Fear kicks in — the trader exits early at $2,020 instead of letting the trade breathe. The price then hits $2,050. The strategy worked; the psychology failed.",
    questions: [
      {
        question: "What is revenge trading?",
        options: [
          "Trading a competitor's asset",
          "Immediately re-entering after a loss, driven by emotion rather than analysis",
          "A strategy designed to recover losses systematically",
          "Holding a trade longer than planned",
        ],
        correctIndex: 1,
        explanation: "Revenge trading is entering trades to emotionally recover losses rather than based on a rational, planned setup.",
      },
      {
        question: "Which emotion most commonly causes traders to exit winning positions too early?",
        options: ["Greed", "Overconfidence", "Fear", "Boredom"],
        correctIndex: 2,
        explanation: "Fear of giving back unrealized profits often causes traders to close winning positions before targets are reached.",
      },
      {
        question: "What is the primary benefit of following a written trading plan?",
        options: [
          "It guarantees profitable trades",
          "It removes emotional decision-making and creates consistency",
          "It eliminates the need for technical analysis",
          "It predicts market moves",
        ],
        correctIndex: 1,
        explanation: "A trading plan removes emotion from decision-making, enabling consistent, rule-based execution over many trades.",
      },
      {
        question: "A trader who focuses on 'process over outcome' understands that:",
        options: [
          "Every trade should be profitable",
          "Losses mean the strategy is broken",
          "An edge plays out over many trades, not individual ones",
          "Risk management is optional with a good strategy",
        ],
        correctIndex: 2,
        explanation: "Even a profitable strategy experiences losing trades. Focusing on process means trusting the edge over a statistically significant sample of trades.",
      },
      {
        question: "What is the most dangerous combination of emotions for a new trader?",
        options: ["Patience and discipline", "Fear and greed", "Confidence and preparation", "Analysis and planning"],
        correctIndex: 1,
        explanation: "Fear and greed together cause irrational entries, premature exits, overleveraging, and deviation from the trading plan.",
      },
    ],
  },
  {
    id: "market-structure",
    title: "Market Structure",
    description: "Understand how markets move in structured patterns of highs and lows — the framework that professional traders use to read price.",
    difficulty: "Intermediate",
    duration: "11 min",
    explanation:
      "Market structure is the study of how price creates sequences of swing highs and swing lows. Every trending market leaves a footprint: higher highs and higher lows in uptrends; lower highs and lower lows in downtrends. Identifying and understanding this structure helps traders align with institutional order flow.",
    concepts: [
      {
        title: "Uptrend Structure",
        body: "An uptrend is characterized by a series of higher highs (HH) and higher lows (HL). Each rally reaches a new peak, and each pullback holds above the previous low. As long as this pattern continues, the trend is intact. A break of a higher low is the first warning sign that the trend may be failing.",
      },
      {
        title: "Downtrend Structure",
        body: "A downtrend shows lower highs (LH) and lower lows (LL). Each bounce fails to reach the previous peak, and each decline makes a new low. In a downtrend, traders look to sell rallies into resistance (lower highs) rather than trying to catch falling knives.",
      },
      {
        title: "Break of Structure (BOS)",
        body: "A Break of Structure occurs when price breaks a significant swing high (in a downtrend, signaling potential bullish reversal) or a significant swing low (in an uptrend, signaling potential bearish reversal). A BOS is one of the most reliable signals that market dynamics are shifting.",
      },
    ],
    example:
      "BTC has been in a downtrend: $60k → $50k → $55k → $42k → $48k → $38k. Each high is lower; each low is lower. Then price rallies and breaks above the last lower high ($48k). This is a Break of Structure — the first real sign the downtrend may be ending. Smart money traders wait for this before going long.",
    questions: [
      {
        question: "What defines an uptrend in terms of market structure?",
        options: [
          "Lower highs and lower lows",
          "Higher highs and higher lows",
          "Equal highs and equal lows",
          "Random price movement with no pattern",
        ],
        correctIndex: 1,
        explanation: "An uptrend consists of higher highs and higher lows — each peak and trough exceeds the previous one.",
      },
      {
        question: "In a downtrend, a trader using market structure would look to:",
        options: [
          "Buy every new low",
          "Sell rallies into lower highs (resistance)",
          "Ignore the trend and trade randomly",
          "Only trade during news events",
        ],
        correctIndex: 1,
        explanation: "In a downtrend, selling into lower highs (failed bounces) aligns with the prevailing trend and institutional order flow.",
      },
      {
        question: "A Break of Structure (BOS) in a downtrend typically signals:",
        options: [
          "Continuation of the downtrend",
          "Higher volatility ahead",
          "A potential bullish reversal as price breaks a lower high",
          "The market is about to crash further",
        ],
        correctIndex: 2,
        explanation: "When price breaks above a significant lower high in a downtrend, it's the first structural sign that sellers are losing control.",
      },
      {
        question: "In an uptrend, which event is the first warning sign the trend may be failing?",
        options: [
          "Price makes a new all-time high",
          "A higher high is formed",
          "A higher low is broken to the downside",
          "Volume increases on an up day",
        ],
        correctIndex: 2,
        explanation: "In an uptrend, breaking a higher low to the downside disrupts the structure and signals potential trend weakness.",
      },
      {
        question: "Which of the following best describes 'lower highs and lower lows'?",
        options: [
          "A sideways, ranging market",
          "A downtrending market",
          "An uptrending market",
          "A market about to reverse upward",
        ],
        correctIndex: 1,
        explanation: "Lower highs and lower lows are the hallmark pattern of a downtrend in market structure analysis.",
      },
    ],
  },
  {
    id: "risk-management",
    title: "Risk Management",
    description: "Learn the rules that protect your capital — position sizing, stop losses, risk-to-reward ratios, and why most traders fail without them.",
    difficulty: "Beginner",
    duration: "8 min",
    explanation:
      "Risk management is the practice of controlling how much you stand to lose on any given trade or across your portfolio. It is the single most important skill a trader can develop. Consistent profits mean nothing if a single losing streak can wipe out the account. Great traders protect capital first, profits second.",
    concepts: [
      {
        title: "Position Sizing",
        body: "Position sizing determines how much of your capital you risk on each trade. A common rule is the 1-2% rule: never risk more than 1-2% of total account equity on a single trade. With a $10,000 account, that means risking no more than $100-$200 per trade. This protects you from ruin during a drawdown.",
      },
      {
        title: "Stop Loss Orders",
        body: "A stop loss is a pre-set price at which your position automatically closes to limit losses. It removes emotion from losing trades by defining your maximum loss before you enter. Never trade without a stop loss. Placing stops at technically meaningful levels (below support, above resistance) rather than arbitrary dollar amounts improves effectiveness.",
      },
      {
        title: "Risk-to-Reward Ratio",
        body: "Risk-to-reward (R:R) compares the potential gain to the potential loss. A 1:2 R:R means you risk $1 to potentially make $2. Trading with a minimum 1:2 R:R means you only need to win 34% of your trades to break even. High R:R setups let traders be wrong more often than right and still be profitable.",
      },
    ],
    example:
      "You have a $5,000 account and want to enter a NASDAQ long at $18,000 with a stop at $17,800 (200-point risk). Using the 1% rule, your max risk is $50. Dividing $50 by $200 risk per unit gives you 0.25 contracts. Your target at $18,400 (400 points) gives a 1:2 R:R. This is a properly structured trade.",
    questions: [
      {
        question: "The '1-2% rule' in risk management refers to:",
        options: [
          "Always targeting a 1-2% profit per trade",
          "Never risking more than 1-2% of total account equity on a single trade",
          "Allocating only 1-2% of your portfolio to trading",
          "Using 1-2x leverage on every position",
        ],
        correctIndex: 1,
        explanation: "The 1-2% rule limits single-trade risk to 1-2% of total account equity, protecting traders from large individual losses.",
      },
      {
        question: "What is the primary purpose of a stop loss order?",
        options: [
          "To lock in profits automatically",
          "To limit losses by closing a position at a pre-defined price",
          "To enter a trade at a better price",
          "To signal entry points",
        ],
        correctIndex: 1,
        explanation: "A stop loss defines your maximum risk per trade and removes the emotional decision of when to exit a losing position.",
      },
      {
        question: "A 1:3 risk-to-reward ratio means:",
        options: [
          "You risk $3 to make $1",
          "You risk $1 to potentially make $3",
          "Your win rate must be 75%",
          "You must win 3 out of every 4 trades",
        ],
        correctIndex: 1,
        explanation: "A 1:3 R:R means for every $1 risked, you target $3 in profit. This means you can be profitable even with a relatively low win rate.",
      },
      {
        question: "With a consistent 1:2 R:R ratio, what win rate is needed to break even?",
        options: ["50%", "40%", "34%", "25%"],
        correctIndex: 2,
        explanation: "At 1:2 R:R, winning 1 trade earns 2 units while losing 2 trades costs 2 units. You break even at roughly 33-34% win rate.",
      },
      {
        question: "Where should stop losses ideally be placed?",
        options: [
          "At a random dollar amount below entry",
          "At technically meaningful levels like below support or above resistance",
          "Always exactly 50 pips from entry",
          "At the previous day's closing price",
        ],
        correctIndex: 1,
        explanation: "Placing stops at technically significant levels respects market structure and reduces the chance of being stopped out by normal price fluctuation.",
      },
    ],
  },
  {
    id: "rsi-indicator",
    title: "RSI — Relative Strength Index",
    description: "Master the RSI indicator to identify overbought and oversold conditions, spot divergences, and time entries with precision.",
    difficulty: "Beginner",
    duration: "8 min",
    explanation:
      "The Relative Strength Index (RSI) is a momentum oscillator developed by J. Welles Wilder that measures the speed and change of price movements. It oscillates between 0 and 100. Traders use it to identify when an asset is overbought (likely to pull back) or oversold (likely to bounce), and to spot hidden divergences between price and momentum.",
    concepts: [
      {
        title: "RSI Scale and Thresholds",
        body: "RSI moves between 0 and 100. A reading above 70 traditionally signals the asset is overbought — buyers have pushed price too far too fast and a correction may follow. A reading below 30 signals oversold — sellers have pushed too hard and a bounce may be near. These levels are guidelines, not guarantees; in strong trends, RSI can stay overbought or oversold for extended periods.",
      },
      {
        title: "RSI Divergence",
        body: "Divergence is one of the most powerful RSI signals. Bullish divergence occurs when price makes a lower low but RSI makes a higher low — sellers are losing momentum even as price falls. Bearish divergence occurs when price makes a higher high but RSI makes a lower high — buyers are losing steam even as price rises. Divergences often precede significant reversals.",
      },
      {
        title: "RSI Midline (50 Level)",
        body: "The 50 level acts as a bull/bear dividing line. RSI consistently above 50 suggests bullish momentum dominates; consistently below 50 suggests bearish pressure. Many traders use a cross of the 50 line as a trend confirmation signal rather than just relying on the 70/30 extremes.",
      },
    ],
    example:
      "Bitcoin is rallying and RSI climbs to 78 — overbought. Meanwhile, price makes a new high but RSI prints a lower high than the previous peak. This bearish divergence on RSI warns that upward momentum is fading. A cautious trader might tighten their stop or take partial profits rather than adding to the long.",
    questions: [
      {
        question: "What does an RSI reading above 70 traditionally indicate?",
        options: ["The asset is in a strong uptrend", "The asset may be overbought and due for a correction", "A guaranteed sell signal", "Low trading volume"],
        correctIndex: 1,
        explanation: "RSI above 70 suggests the asset is overbought — momentum has been very strong recently and a pullback may be approaching, though it's not a guaranteed reversal.",
      },
      {
        question: "What is RSI bearish divergence?",
        options: [
          "RSI and price both make higher highs",
          "Price makes a higher high while RSI makes a lower high",
          "Price makes a lower low while RSI makes a higher low",
          "RSI drops below 30",
        ],
        correctIndex: 1,
        explanation: "Bearish divergence occurs when price reaches a new high but RSI fails to match it — a sign that upward momentum is weakening and a reversal may follow.",
      },
      {
        question: "What does the RSI 50 level represent?",
        options: [
          "The average of the overbought and oversold levels",
          "A level to always buy at",
          "The bull/bear dividing line — above 50 is bullish, below 50 is bearish",
          "The reset point after a divergence",
        ],
        correctIndex: 2,
        explanation: "The 50 midline divides bullish momentum (RSI above 50) from bearish momentum (RSI below 50), often used for trend confirmation.",
      },
      {
        question: "In a strong uptrend, RSI can remain above 70 for extended periods. What does this tell us?",
        options: [
          "The trend is about to immediately reverse",
          "The indicator is broken",
          "Overbought levels are relative to the trend — strong trends can stay overbought",
          "You should always sell when RSI is above 70",
        ],
        correctIndex: 2,
        explanation: "In powerful trends, RSI can stay in extreme territory for much longer than expected. Context matters — overbought in a choppy market is different from overbought in a strong trend.",
      },
      {
        question: "Bullish RSI divergence occurs when:",
        options: [
          "RSI is above 70 and price is rising",
          "Price makes a lower low but RSI makes a higher low",
          "Both price and RSI make higher highs",
          "RSI crosses above 50",
        ],
        correctIndex: 1,
        explanation: "Bullish divergence: price sets a new low but RSI's low is higher than its previous — buyers are gaining hidden strength even as price falls, often signaling a reversal.",
      },
    ],
  },
  {
    id: "macd",
    title: "MACD — Trend & Momentum Indicator",
    description: "Learn how to use MACD to identify trend direction, momentum shifts, and powerful signal line crossovers.",
    difficulty: "Intermediate",
    duration: "10 min",
    explanation:
      "The Moving Average Convergence Divergence (MACD) indicator, created by Gerald Appel, is one of the most widely used technical tools in the world. It shows the relationship between two exponential moving averages (typically the 12 and 26 EMA) and a signal line (9 EMA of the MACD). Together they reveal trend direction, momentum, and potential reversal points.",
    concepts: [
      {
        title: "MACD Components",
        body: "The MACD line is the difference between the 12-period EMA and 26-period EMA. When the 12 EMA is above the 26 EMA, the MACD line is positive (bullish). The signal line is a 9-period EMA of the MACD line itself — it's smoother and slower. The histogram shows the distance between MACD and its signal line, making momentum changes easy to visualize.",
      },
      {
        title: "Signal Line Crossovers",
        body: "The most common MACD trading signal is the crossover. When the MACD line crosses above the signal line, it's a bullish signal — momentum is shifting upward. When MACD crosses below the signal line, it's bearish. Crossovers near the zero line are more significant than those far from it. Always use crossovers in the context of the broader trend.",
      },
      {
        title: "MACD Divergence",
        body: "Like RSI, MACD divergence is a high-value signal. Bullish MACD divergence: price makes a lower low but MACD makes a higher low. Bearish divergence: price makes a higher high but MACD makes a lower high. These divergences warn that the current price move lacks momentum conviction and a reversal may be building.",
      },
    ],
    example:
      "EUR/USD has been in a downtrend for weeks. On the daily chart, price makes a new 3-month low at 1.0600, but the MACD histogram makes a less negative low than the previous swing — bullish MACD divergence. Shortly after, the MACD line crosses above the signal line. A trader might use this as a signal to start looking for long setups on lower timeframes.",
    questions: [
      {
        question: "What does the MACD line represent?",
        options: [
          "The 9-period EMA of price",
          "The difference between the 12-period EMA and 26-period EMA",
          "The average of the high and low prices",
          "A ratio of volume to price",
        ],
        correctIndex: 1,
        explanation: "The MACD line = 12 EMA minus 26 EMA. When positive, the short-term average is above the long-term average — bullish. When negative, bearish.",
      },
      {
        question: "A bullish MACD crossover occurs when:",
        options: [
          "The MACD line crosses below the signal line",
          "The MACD line crosses above the signal line",
          "The histogram turns negative",
          "The MACD line goes below zero",
        ],
        correctIndex: 1,
        explanation: "A bullish crossover: MACD line crosses above the signal line, indicating upward momentum is accelerating.",
      },
      {
        question: "The MACD histogram represents:",
        options: [
          "The absolute price level",
          "The distance between the MACD line and the signal line",
          "Trading volume",
          "The 26-period EMA",
        ],
        correctIndex: 1,
        explanation: "The histogram shows the difference between the MACD line and signal line. Growing bars = increasing momentum; shrinking bars = fading momentum.",
      },
      {
        question: "Bearish MACD divergence means:",
        options: [
          "MACD and price both make higher highs",
          "Price makes a higher high but MACD makes a lower high",
          "Price makes a lower low and MACD follows",
          "The signal line crosses above MACD",
        ],
        correctIndex: 1,
        explanation: "Bearish divergence: price sets a new high but MACD's high is lower than the previous. Momentum is fading despite the price rally — a warning sign.",
      },
      {
        question: "Where are MACD crossovers considered most significant?",
        options: [
          "When MACD is far from zero",
          "When price is at an all-time high",
          "Near the zero line, as they signal stronger momentum shifts",
          "During low-volume sessions",
        ],
        correctIndex: 2,
        explanation: "Crossovers near the zero line indicate a genuine shift in the dominant trend momentum, rather than just a short-term fluctuation.",
      },
    ],
  },
  {
    id: "bollinger-bands",
    title: "Bollinger Bands",
    description: "Understand how Bollinger Bands measure volatility, identify squeeze setups, and signal potential breakouts and reversals.",
    difficulty: "Intermediate",
    duration: "9 min",
    explanation:
      "Bollinger Bands, developed by John Bollinger, consist of three lines: a middle band (20-period SMA), an upper band (2 standard deviations above), and a lower band (2 standard deviations below). As volatility increases, the bands widen; as volatility decreases, they contract. This dynamic relationship makes Bollinger Bands one of the most versatile indicators for spotting breakouts, reversals, and ranging conditions.",
    concepts: [
      {
        title: "Band Squeeze",
        body: "The Bollinger Band Squeeze occurs when the bands contract to their narrowest point in months. This signals that volatility has compressed and a major move is coming — though not which direction. Traders watch for the squeeze as a setup, then wait for price to break out of the bands to define the direction of the move. The longer the squeeze, the stronger the eventual breakout tends to be.",
      },
      {
        title: "Walking the Bands",
        body: "In strong trends, price can 'walk' along the upper or lower band for extended periods. In an uptrend, repeated closes near or outside the upper band signal sustained bullish momentum — not necessarily a reversal. Conversely, a stock repeatedly tagging the lower band in a downtrend reflects persistent selling pressure. This contradicts the naive view that touching a band is always a reversal signal.",
      },
      {
        title: "Mean Reversion",
        body: "Bollinger Bands are built on the statistical concept that price tends to return to its mean (middle band) after an extreme move. In ranging markets, when price tags the upper band and starts to turn lower, traders may look to sell back toward the middle band — and vice versa at the lower band. This mean-reversion strategy works best in sideways, non-trending markets.",
      },
    ],
    example:
      "Apple stock has traded in a tight range for 3 weeks. The Bollinger Bands have squeezed to their tightest point in 6 months. On day 22, price gaps up and closes convincingly above the upper band on high volume. A breakout trader enters long, targeting a move equal to the width of the squeeze. The tight consolidation had been coiling energy for a significant upward move.",
    questions: [
      {
        question: "What do the upper and lower Bollinger Bands represent?",
        options: [
          "Fixed price levels determined by the market",
          "2 standard deviations above and below the middle moving average",
          "The daily high and low prices",
          "Support and resistance levels from the prior week",
        ],
        correctIndex: 1,
        explanation: "The bands are set 2 standard deviations above and below the 20-period SMA. They expand/contract based on volatility.",
      },
      {
        question: "A Bollinger Band Squeeze signals:",
        options: [
          "A confirmed upward breakout",
          "A confirmed downward breakdown",
          "Compressed volatility and a potential major move in either direction",
          "The end of a trend",
        ],
        correctIndex: 2,
        explanation: "The squeeze shows volatility has dried up. A big move is likely coming but the direction is not defined until price breaks out.",
      },
      {
        question: "'Walking the bands' in an uptrend means:",
        options: [
          "Price is bouncing between the upper and lower bands",
          "The bands are widening rapidly",
          "Price consistently closes near or above the upper band, signaling strong momentum",
          "Price is about to reverse from the upper band",
        ],
        correctIndex: 2,
        explanation: "In strong uptrends, repeated upper band tags are a sign of momentum strength, not an imminent reversal.",
      },
      {
        question: "Mean reversion with Bollinger Bands works best in which market condition?",
        options: ["Strong trending markets", "Ranging, sideways markets", "After a Bollinger Squeeze", "High-volume breakout sessions"],
        correctIndex: 1,
        explanation: "In ranging markets, price oscillates around the middle band. Fading moves to the extremes and targeting the middle band is the mean-reversion strategy.",
      },
      {
        question: "The middle Bollinger Band is typically:",
        options: ["A 50-period EMA", "A 200-period SMA", "A 20-period SMA", "A 9-period EMA"],
        correctIndex: 2,
        explanation: "The standard middle Bollinger Band is a 20-period Simple Moving Average — the baseline from which the upper and lower bands are calculated.",
      },
    ],
  },
  {
    id: "fibonacci-retracement",
    title: "Fibonacci Retracement",
    description: "Discover how Fibonacci ratios identify precise support and resistance levels where trends frequently pause and resume.",
    difficulty: "Intermediate",
    duration: "9 min",
    explanation:
      "Fibonacci retracement is a technical analysis tool based on the Fibonacci sequence — a mathematical sequence where each number is the sum of the two before it. The ratios derived from this sequence (23.6%, 38.2%, 50%, 61.8%, 78.6%) appear with remarkable regularity in financial markets. Traders use these levels to anticipate where a retracement will end before the original trend resumes.",
    concepts: [
      {
        title: "Key Fibonacci Levels",
        body: "The most important Fibonacci levels are 38.2%, 50%, and 61.8%. The 61.8% level — known as the 'golden ratio' — is considered the most critical. A retracement that holds the 61.8% often signals a healthy continuation of the primary trend. The 38.2% is shallow and seen in strong trends. The 50% level isn't technically a Fibonacci ratio but is widely used as a psychologically important midpoint.",
      },
      {
        title: "Drawing Fibonacci Correctly",
        body: "To draw Fibonacci retracements, identify a significant swing low and swing high (in an uptrend). Drag from the swing low to the swing high — the tool automatically plots horizontal levels at each Fibonacci ratio. In a downtrend, drag from the swing high to swing low. Fibonacci levels are most reliable when drawn from clearly identifiable, significant swing points.",
      },
      {
        title: "Fibonacci Confluence",
        body: "The most powerful Fibonacci setups occur when a retracement level aligns with another technical level — such as a previous support, a moving average, or a structure level. This convergence of factors is called confluence. A 61.8% Fibonacci level that also sits at a prior support and the 200 EMA is a significantly more compelling entry zone than a Fibonacci level in isolation.",
      },
    ],
    example:
      "Gold rallied from $1,800 to $2,100 — a $300 move. You draw Fibonacci from the swing low ($1,800) to the swing high ($2,100). The 61.8% retracement sits at $1,914. Price pulls back and stalls exactly at $1,914, showing bullish candles. This Fibonacci level acted as support. A trader looking for a pullback entry would find this a compelling area to initiate a long position.",
    questions: [
      {
        question: "Which Fibonacci level is known as the 'golden ratio' and considered most significant?",
        options: ["38.2%", "50%", "61.8%", "78.6%"],
        correctIndex: 2,
        explanation: "The 61.8% level, derived from the golden ratio of the Fibonacci sequence, is the most widely respected retracement level in technical analysis.",
      },
      {
        question: "To draw Fibonacci retracements in an uptrend, you should:",
        options: [
          "Drag from the swing high to swing low",
          "Drag from the swing low to swing high",
          "Draw a horizontal line at the 50% midpoint",
          "Identify the last 10 closing prices",
        ],
        correctIndex: 1,
        explanation: "In an uptrend, Fibonacci is drawn from the swing low to the swing high, plotting retracement levels between those two points.",
      },
      {
        question: "A shallow retracement to the 38.2% level typically indicates:",
        options: ["A weak trend about to reverse", "A very strong trend with powerful momentum", "The asset is ranging", "MACD divergence"],
        correctIndex: 1,
        explanation: "When price only retraces to the 38.2% level before resuming, it signals powerful underlying momentum — buyers or sellers are stepping in early.",
      },
      {
        question: "What is Fibonacci 'confluence'?",
        options: [
          "Using multiple Fibonacci tools simultaneously",
          "When a Fibonacci level aligns with other technical factors like support, EMAs, or structure",
          "A rare occurrence of the 61.8% level",
          "The overlap of two Fibonacci sequences",
        ],
        correctIndex: 1,
        explanation: "Confluence is when a Fibonacci level coincides with other technical factors, making that zone a much stronger area of interest.",
      },
      {
        question: "Why is the 50% retracement level widely used even though it is not a true Fibonacci ratio?",
        options: [
          "It was added by modern trading platforms",
          "John Bollinger included it in his indicator",
          "It represents the psychologically important midpoint of a move",
          "It coincides with the 200 SMA",
        ],
        correctIndex: 2,
        explanation: "The 50% level isn't a Fibonacci number but is widely respected as the psychological midpoint of a move — markets often react at exactly the halfway point.",
      },
    ],
  },
  {
    id: "volume-analysis",
    title: "Volume Analysis",
    description: "Learn how trading volume confirms trends, exposes weak moves, and gives you a crucial edge in reading market conviction.",
    difficulty: "Beginner",
    duration: "8 min",
    explanation:
      "Volume is the total number of shares, contracts, or units traded in a given period. It is one of the most fundamental yet underused pieces of data in trading. Volume reveals the conviction behind price moves. A price rally on high volume is far more meaningful than one on thin volume. Understanding volume transforms how you read any chart.",
    concepts: [
      {
        title: "Volume Confirms Trends",
        body: "In a healthy uptrend, price advances should occur on rising or above-average volume, and pullbacks should occur on declining volume. This pattern tells you buyers are enthusiastic during rallies and sellers are halfhearted during dips. When price rises on declining volume, it's a warning — the move may be losing institutional support and could reverse.",
      },
      {
        title: "Volume Spikes and Climaxes",
        body: "Unusually large volume spikes — particularly at the end of extended trends — can signal exhaustion. A 'buying climax' occurs when price surges to a new high on massive volume, then reverses sharply. A 'selling climax' (capitulation) occurs when price drops heavily on enormous volume, then bounces. These extreme-volume events mark potential trend reversals.",
      },
      {
        title: "Volume and Breakouts",
        body: "When price breaks out of a consolidation or key resistance level, volume is critical. A breakout on high volume confirms institutional participation — real money is behind the move. A breakout on low volume is suspect and often fails (a 'false breakout'). Waiting for volume confirmation before entering a breakout trade significantly improves accuracy.",
      },
    ],
    example:
      "Tesla breaks above $250 resistance — a level that held for 3 months. On the breakout day, volume is 3x the 20-day average. This confirms institutions are participating in the breakout, not just retail traders. A volume trader would consider this a high-conviction entry. If volume had been below average, they would wait to see if the breakout holds or fails.",
    questions: [
      {
        question: "In a healthy uptrend, what pattern should volume follow?",
        options: [
          "Volume should be equal on up and down days",
          "Volume should be higher on rallies and lower on pullbacks",
          "Volume should decline throughout the trend",
          "Volume is irrelevant in an uptrend",
        ],
        correctIndex: 1,
        explanation: "Healthy uptrends show higher volume on advances (buyers are eager) and lower volume on pullbacks (sellers are halfhearted).",
      },
      {
        question: "A breakout above resistance on very low volume typically signals:",
        options: [
          "Strong institutional buying",
          "A highly reliable breakout",
          "A potential false breakout lacking conviction",
          "The start of a new trend",
        ],
        correctIndex: 2,
        explanation: "Low-volume breakouts often fail — without institutional participation backing the move, price tends to return into the range.",
      },
      {
        question: "A 'selling climax' or capitulation is characterized by:",
        options: [
          "Price gradually declining over weeks on low volume",
          "A sharp drop on enormous volume followed by a bounce",
          "Consistent low-volume selling",
          "Price making a new high then reversing",
        ],
        correctIndex: 1,
        explanation: "Capitulation: a violent price drop on extreme volume that exhausts all sellers at once, often marking a major bottom.",
      },
      {
        question: "Price rising while volume is declining consistently suggests:",
        options: [
          "A very healthy and strong uptrend",
          "High retail confidence in the trend",
          "The rally may lack institutional conviction and could be vulnerable to reversal",
          "Accumulation by smart money",
        ],
        correctIndex: 2,
        explanation: "Rising price with falling volume is a divergence warning — the move lacks the broad participation needed to sustain it.",
      },
      {
        question: "A 'buying climax' occurs when:",
        options: [
          "Price reaches a new low on moderate volume",
          "Volume dries up at the top of an uptrend",
          "Price surges to a new high on massive volume then reverses sharply",
          "Two consecutive up days occur on high volume",
        ],
        correctIndex: 2,
        explanation: "A buying climax marks the last desperate rush of buyers at a top. The subsequent reversal signals that demand is exhausted.",
      },
    ],
  },
  {
    id: "price-action-trading",
    title: "Price Action Trading",
    description: "Trade purely from raw price movement — no lagging indicators required. Learn the methods professional traders use to read the market directly.",
    difficulty: "Advanced",
    duration: "13 min",
    explanation:
      "Price action trading is the practice of making trading decisions based entirely on the raw price movement shown on a chart — without relying on lagging indicators. By reading candlestick patterns, structure, and momentum directly, price action traders aim to understand what buyers and sellers are actually doing in real time. Many professional prop traders and institutional traders trade using price action alone.",
    concepts: [
      {
        title: "Pin Bars (Hammer and Shooting Star)",
        body: "A pin bar is a single candlestick with a small body and a long wick in one direction. The long wick shows that price was pushed significantly in one direction during the session but was rejected — and closed near where it opened. A bullish pin bar (long lower wick) at support shows strong rejection of lower prices. A bearish pin bar (long upper wick) at resistance shows rejection of higher prices. Context is everything — a pin bar in the middle of a range means little; one at a key level is significant.",
      },
      {
        title: "Inside Bars and Consolidation",
        body: "An inside bar is a candle whose high and low are entirely within the range of the previous candle. It represents a pause in momentum — buyers and sellers are in temporary equilibrium. Inside bars often form during consolidation before continuation moves. A breakout from an inside bar in the direction of the prevailing trend is a high-probability setup. Multiple inside bars in a row create increasingly compressed 'coiling' patterns.",
      },
      {
        title: "Failure Swings and Trend Changes",
        body: "A failure swing occurs when price attempts to make a new high (or low) but fails and reverses before doing so. In an uptrend: if price fails to make a new high and then breaks the most recent low, this is a bearish failure swing — a structural shift. In a downtrend: if price fails to make a new low and breaks the last high, it's a bullish failure swing. These are early signals of trend reversal confirmed by structure.",
      },
    ],
    example:
      "GBP/USD is in a clear downtrend: lower highs and lower lows. Price rallies back to a former support-turned-resistance at 1.2650. At that level, a bearish pin bar forms — a small body near the bottom with a long upper wick that reaches above 1.2650 and then closes back below it. This tells you: buyers tried to push through resistance, but sellers overwhelmed them and slammed price back down. A price action trader sells at the close of the pin bar with a stop above the wick.",
    questions: [
      {
        question: "What does a bullish pin bar at a key support level indicate?",
        options: [
          "Sellers are in complete control",
          "Buyers rejected lower prices and pushed back strongly",
          "The support level has been broken",
          "Volume is about to spike",
        ],
        correctIndex: 1,
        explanation: "The long lower wick of a bullish pin bar shows that price fell below support but buyers stepped in forcefully, closing the session near its open — rejection of lower prices.",
      },
      {
        question: "An inside bar primarily signals:",
        options: [
          "A confirmed breakout in progress",
          "A reversal is guaranteed",
          "Momentary equilibrium and compressed volatility before the next move",
          "High trading volume",
        ],
        correctIndex: 2,
        explanation: "Inside bars show that neither buyers nor sellers dominated the session — a pause. The breakout direction from an inside bar often continues the prior trend.",
      },
      {
        question: "What is a 'bearish failure swing' in an uptrend?",
        options: [
          "Price makes a higher high and continues higher",
          "Price fails to make a new high and then breaks below the most recent swing low",
          "RSI reaches overbought territory",
          "A bearish candle forms after three green candles",
        ],
        correctIndex: 1,
        explanation: "A bearish failure swing: price attempts a new high, fails, and then breaks the last swing low — a structural shift signaling the uptrend may be ending.",
      },
      {
        question: "Why is the location of a price action signal (like a pin bar) so important?",
        options: [
          "It determines the color of the candle",
          "Location adds context — a signal at a key level is significantly more reliable than one in no-man's-land",
          "Signals in the middle of a range are more reliable",
          "Location only matters on daily charts",
        ],
        correctIndex: 1,
        explanation: "A pin bar at a major support or resistance level has context and meaning. The same pin bar floating in the middle of a range has no structural significance.",
      },
      {
        question: "What is the main advantage of trading with price action rather than indicators?",
        options: [
          "Indicators provide more accurate signals",
          "Price action removes all risk from trading",
          "Price action is not subject to lag — you read real-time market behavior directly",
          "Price action only works on daily charts",
        ],
        correctIndex: 2,
        explanation: "Indicators are derived from price and therefore lag. Price action reads the primary data — actual price movement — without delay, giving traders faster, more direct market information.",
      },
    ],
  },

  // ── NEW LESSONS ────────────────────────────────────────────────────────────

  {
    id: "candlestick-patterns",
    title: "Candlestick Patterns",
    description: "Learn to read the most reliable single and multi-candle patterns that signal reversals and continuations — the visual language every trader must speak.",
    difficulty: "Beginner",
    duration: "10 min",
    explanation:
      "Candlestick patterns are the building blocks of chart reading. Each candle tells a story of the battle between buyers and sellers over a given time period — and certain combinations repeat with enough reliability to give traders a statistical edge. Understanding these patterns gives you an immediate visual read on market sentiment before price has a chance to confirm through structure.",
    concepts: [
      {
        title: "Reversal Patterns — Bullish",
        body: "The Hammer has a small body near the top and a long lower wick (at least 2x the body) — buyers absorbed selling pressure and drove price back up. The Bullish Engulfing pattern is two candles: a small red candle followed by a larger green candle whose body completely engulfs the first. It signals that buyers have overwhelmed sellers decisively. The Morning Star is a three-candle pattern: a large red candle, a small-bodied candle (gap or doji) of indecision, then a large green candle — a classic bottoming sequence.",
      },
      {
        title: "Reversal Patterns — Bearish",
        body: "The Shooting Star mirrors the Hammer: small body near the bottom with a long upper wick — buyers attempted a rally but were rejected by sellers. The Bearish Engulfing is a small green candle followed by a larger red candle that completely engulfs it — sellers have taken control. The Evening Star is the bearish equivalent of the Morning Star: large green candle, indecision candle, then a large red candle — a classic topping pattern found at resistance or after extended uptrends.",
      },
      {
        title: "Indecision & Continuation Patterns",
        body: "A Doji forms when open and close are nearly equal, leaving a cross shape. It represents indecision — neither buyers nor sellers won the session. Context matters: a Doji after a long trend warns of exhaustion. A Gravestone Doji (long upper wick, no lower wick) signals bearish rejection at highs. A Dragonfly Doji (long lower wick, no upper wick) signals bullish rejection at lows. Three White Soldiers (three consecutive strong green candles) and Three Black Crows (three consecutive strong red candles) are high-conviction continuation patterns showing sustained momentum.",
      },
    ],
    example:
      "EUR/USD has been falling for three days. On the daily chart, you spot a Hammer candle forming at a major support level at 1.0800 — the wick extends 60 pips below the body, showing sellers tried to break support but buyers snapped price back up. The next candle opens and moves higher, confirming the reversal signal. A trader enters long at the open of the confirmation candle with a stop below the Hammer's wick and a target at the next resistance level — a clean 1:3 risk-to-reward setup driven entirely by the candlestick signal.",
    questions: [
      {
        question: "What does a Hammer candlestick signal when found at a support level?",
        options: [
          "Sellers are in complete control and price will continue falling",
          "Buyers rejected lower prices — a potential reversal to the upside",
          "The market is in a strong downtrend",
          "Volume must spike for the signal to be valid",
        ],
        correctIndex: 1,
        explanation: "The Hammer's long lower wick shows that sellers pushed price down significantly during the session, but buyers overcame that pressure and closed near the open — a rejection of lower prices and a warning that sellers may be losing control.",
      },
      {
        question: "A Bullish Engulfing pattern requires:",
        options: [
          "Three consecutive green candles",
          "A green candle that opens and closes within the previous red candle",
          "A larger green candle whose body completely engulfs the body of the preceding red candle",
          "A Doji followed by a green candle",
        ],
        correctIndex: 2,
        explanation: "In a Bullish Engulfing pattern, the second (green) candle's body must fully contain the first (red) candle's body. This shows buyers overwhelmed sellers so completely that they covered all the prior session's losses and then some.",
      },
      {
        question: "What does a Doji candle primarily indicate?",
        options: [
          "A confirmed bullish reversal",
          "Strong selling pressure",
          "Indecision — neither buyers nor sellers dominated the session",
          "A breakout is imminent",
        ],
        correctIndex: 2,
        explanation: "A Doji forms when open and close are nearly identical. It means the session ended in a draw between buyers and sellers — indecision. After a prolonged trend, a Doji is a warning that momentum is stalling.",
      },
      {
        question: "The Evening Star pattern is:",
        options: [
          "A bullish reversal signal at support",
          "A three-candle bearish reversal pattern found at the top of an uptrend",
          "A continuation pattern in a downtrend",
          "A single candle with a long upper wick",
        ],
        correctIndex: 1,
        explanation: "The Evening Star is a three-candle top reversal: a large green candle (bullish momentum), a small-bodied indecision candle, then a large red candle. It signals buyers are exhausting and sellers are taking over — especially powerful at resistance.",
      },
      {
        question: "Why does context matter when reading candlestick patterns?",
        options: [
          "It doesn't — patterns work equally well anywhere on the chart",
          "Patterns are only valid on daily timeframes",
          "The same pattern has much higher reliability at a key support/resistance level than in the middle of a range",
          "Context only applies to Doji candles",
        ],
        correctIndex: 2,
        explanation: "A Hammer at a major support level or a Shooting Star at resistance carries structural significance — the level itself adds confluence. The same candle appearing randomly mid-chart has no such weight and should be treated with skepticism.",
      },
    ],
  },

  {
    id: "multi-timeframe-analysis",
    title: "Multi-Timeframe Analysis",
    description: "Learn to align your bias on higher timeframes and time your entries on lower timeframes — the technique that separates consistently profitable traders from the rest.",
    difficulty: "Intermediate",
    duration: "11 min",
    explanation:
      "Multi-timeframe analysis (MTF) is the practice of analyzing a market across two or more timeframes before placing a trade. The higher timeframe establishes context and directional bias — is the macro trend bullish or bearish? The lower timeframe provides the precision entry trigger. Trading with the higher-timeframe trend dramatically improves your win rate because you're positioning in the direction of the largest players' momentum. Going against the higher-timeframe trend is one of the most common and costly mistakes newer traders make.",
    concepts: [
      {
        title: "The Top-Down Approach",
        body: "Start from the highest timeframe relevant to your trading style and work downward. Swing traders typically use: Weekly → Daily → 4-Hour. Day traders use: Daily → 1-Hour → 15-Minute. Scalpers use: 1-Hour → 15-Minute → 5-Minute. On the highest timeframe, identify the overall trend direction and key structural levels (major support/resistance, swing highs and lows). This is your roadmap — everything you do on lower timeframes should be filtered through this macro picture.",
      },
      {
        title: "Establishing Directional Bias",
        body: "Once you've identified the higher-timeframe trend, you have your bias. In a daily uptrend (higher highs and higher lows), you are only looking to buy on the lower timeframe — never sell. This single filter eliminates a massive category of losing trades. Bias can also be established using indicators on the higher timeframe: if price is above the 200-period moving average on the daily, the macro bias is bullish. Wait for price to pull back to a key level on the lower timeframe before entering in the trend direction.",
      },
      {
        title: "Entry Timing on the Lower Timeframe",
        body: "Once higher-timeframe bias is clear, drop to the lower timeframe to find a precision entry. You're looking for a lower-timeframe trigger that aligns with the higher-timeframe bias — a bullish engulfing candle at support, a breakout and retest, or a price action signal at a key level. The power of MTF analysis is that your stop loss on the lower timeframe is much tighter (because you're entering precisely), while your profit target is set by the higher-timeframe structure. This naturally produces better risk-to-reward ratios.",
      },
    ],
    example:
      "On the daily chart, SPY is in a clear uptrend: higher highs and higher lows. Price has pulled back to the 50-day moving average, a historically significant support level — this is your higher-timeframe setup. You drop to the 15-minute chart and wait. On the 15-minute, a bullish engulfing pattern forms right at the $445 level (which aligns with the daily 50MA). You enter long with a stop below the 15-minute swing low ($443.50) and a target at the prior daily swing high ($455). Your risk is $1.50/share; your reward is $10/share — a 1:6.7 risk-to-reward ratio made possible by top-down analysis.",
    questions: [
      {
        question: "What is the primary purpose of analyzing a higher timeframe before entering a trade?",
        options: [
          "To find more indicators to confirm the trade",
          "To establish the macro trend direction and bias — only then do you look for entries on lower timeframes",
          "To identify the exact entry price",
          "Higher timeframes are only useful for swing trading",
        ],
        correctIndex: 1,
        explanation: "The higher timeframe tells you the 'big picture' — whether you should be looking to buy or sell. It prevents you from trading counter-trend on lower timeframes, which is one of the most common causes of losing trades.",
      },
      {
        question: "In a confirmed daily uptrend, how should you use the lower timeframe?",
        options: [
          "Look for both buy and sell setups equally",
          "Only look for short (sell) entries at resistance",
          "Only look for long (buy) entries — wait for pullbacks to key levels and enter on bullish triggers",
          "Ignore the lower timeframe entirely",
        ],
        correctIndex: 2,
        explanation: "When the daily trend is up, your bias is bullish. You use the lower timeframe to time your entry precisely — finding a pullback to support and a bullish trigger. Selling against a daily uptrend puts you on the wrong side of the market's dominant force.",
      },
      {
        question: "A typical timeframe combination for a day trader using MTF analysis would be:",
        options: [
          "Monthly → Weekly → Daily",
          "Weekly → Daily → 4-Hour",
          "Daily → 1-Hour → 15-Minute",
          "5-Minute → 1-Minute → Tick chart",
        ],
        correctIndex: 2,
        explanation: "Day traders commonly use the Daily chart to establish bias, the 1-Hour to identify key levels and the setup, and the 15-Minute to time the precise entry. This provides a structured, contextual view across three relevant timeframes.",
      },
      {
        question: "Why does MTF analysis typically produce better risk-to-reward ratios?",
        options: [
          "It eliminates all risk from trading",
          "You enter on the lower timeframe (tight stop) but target the higher-timeframe structure (large profit target)",
          "It guarantees winning trades",
          "MTF analysis only works in trending markets",
        ],
        correctIndex: 1,
        explanation: "Entering on a lower timeframe allows for a precise, tight stop loss. But because the trade is aligned with the higher-timeframe structure, the profit target can be set at a major higher-timeframe level far away — naturally creating favorable risk-to-reward ratios.",
      },
      {
        question: "What happens when a trader ignores higher-timeframe context?",
        options: [
          "Nothing — all timeframes are equally valid independently",
          "They often take counter-trend trades that appear valid locally but are fighting the dominant market flow",
          "Their entries become more precise",
          "Indicators become more reliable",
        ],
        correctIndex: 1,
        explanation: "Without higher-timeframe context, a trader might see a valid buy setup on the 5-minute chart while the daily chart is in a strong downtrend — and wonder why it fails. Ignoring macro context means trading against institutional momentum, which is a losing game over time.",
      },
    ],
  },

  {
    id: "vwap",
    title: "VWAP & Institutional Benchmarks",
    description: "Master the indicator every professional desk uses. VWAP is the single most important intraday price level — learn to use it the way institutions do.",
    difficulty: "Intermediate",
    duration: "9 min",
    explanation:
      "VWAP — Volume Weighted Average Price — is the average price a security has traded at throughout the day, weighted by volume at each price level. It's calculated by multiplying each transaction's price by its volume, summing those values, and dividing by total volume. Unlike a simple moving average, VWAP accounts for volume, making it far more meaningful as a price reference. Institutional traders — pension funds, mutual funds, market makers — use VWAP as their execution benchmark. They try to buy below VWAP and sell above it. This creates a magnetic, self-reinforcing dynamic around the VWAP level that every serious day trader must understand.",
    concepts: [
      {
        title: "How VWAP Works & Why Institutions Use It",
        body: "VWAP resets at the start of each trading session and cumulates throughout the day. It represents the 'fair value' of a security for that session based on both price and volume — not just price. Institutional algorithms are often benchmarked against VWAP: if they buy below VWAP, they're considered to have executed well; above VWAP means they paid more than the average trader that day. Because so many large players use it, VWAP becomes a self-fulfilling level — price frequently bounces off it, and breaks below/above VWAP carry significant weight. A stock consistently holding above VWAP is considered bullish for the day.",
      },
      {
        title: "VWAP as Dynamic Support & Resistance",
        body: "VWAP acts as a dynamic intraday support and resistance line. In a bullish day, price tends to stay above VWAP; pullbacks to VWAP often find buyers (institutional accumulation). In a bearish day, VWAP acts as resistance — rallies back to it tend to fail and provide short entries. A clean break above VWAP with volume is bullish; a break below with volume signals the bears are in control. The VWAP band (standard deviation bands above and below) shows how extended price is — extreme moves to the 2nd standard deviation band frequently mean-revert back toward VWAP.",
      },
      {
        title: "Anchored VWAP & Key Applications",
        body: "While daily VWAP resets each session, Anchored VWAP (AVWAP) lets traders set VWAP from any significant price point — an earnings gap, a major swing low, a key news event. AVWAP from a major swing low shows the average cost basis of buyers since that move began — if price holds above it, those buyers are profitable and unlikely to sell. AVWAP from a swing high shows the average short entry — if price reclaims that level, shorts are underwater and covering. This makes Anchored VWAP one of the most powerful tools for identifying institutional positioning.",
      },
    ],
    example:
      "SPY opens the session and immediately drops below VWAP in the first 30 minutes. Every rally back to VWAP ($447.20) gets rejected — sellers defend it consistently. A day trader notes this: they take short entries on each VWAP test, using the VWAP line itself as resistance with a stop just above it. The trade targets the previous day's low. By trading with the institutional flow (selling above VWAP in a bearish session), the trader aligns with the dominant intraday trend rather than fighting it.",
    questions: [
      {
        question: "What makes VWAP different from a simple moving average?",
        options: [
          "VWAP uses closing prices only",
          "VWAP resets weekly rather than daily",
          "VWAP weights price by volume at each level, making it a true reflection of where most trading activity occurred",
          "VWAP is only used by retail traders",
        ],
        correctIndex: 2,
        explanation: "A simple moving average treats all price points equally. VWAP weights each price by the volume traded at it — meaning high-volume price levels have more influence. This makes VWAP a far more meaningful 'fair value' reference than a simple average.",
      },
      {
        question: "Why do institutional traders care so much about VWAP?",
        options: [
          "It predicts the next day's open",
          "Their execution performance is benchmarked against VWAP — buying below it means they got a good price",
          "VWAP generates buy/sell signals automatically",
          "It shows the overnight gap direction",
        ],
        correctIndex: 1,
        explanation: "Institutional traders and their algorithms are evaluated on execution quality relative to VWAP. Buying below VWAP = beating the benchmark. This creates a consistent pattern: large buyers defend VWAP as support because acquiring stock below it is their mandate.",
      },
      {
        question: "In a bearish intraday session, VWAP typically acts as:",
        options: [
          "Strong support that buyers defend",
          "A resistance level — rallies back to VWAP tend to fail",
          "A meaningless line that price ignores",
          "A buy signal when touched",
        ],
        correctIndex: 1,
        explanation: "When price is consistently below VWAP throughout the session, the trend is bearish and sellers are in control. Rallies back to VWAP find institutional sellers defending it as resistance — making it an ideal location for short entries in a downtrend day.",
      },
      {
        question: "What is Anchored VWAP (AVWAP) used for?",
        options: [
          "Replacing daily VWAP on intraday charts",
          "Measuring VWAP from a significant historical event (earnings, swing high/low) to understand institutional cost basis since that move",
          "It's the same as regular VWAP",
          "AVWAP only works on stock charts, not futures",
        ],
        correctIndex: 1,
        explanation: "Anchored VWAP lets you set VWAP from any meaningful price event. Anchoring to a major swing low shows the average cost of all buyers since that bottom — if price holds above it, they're profitable. This reveals institutional positioning that regular VWAP misses.",
      },
      {
        question: "Price holding consistently above VWAP throughout a session indicates:",
        options: [
          "Sellers are in control — look for short opportunities",
          "VWAP has no significance for that day",
          "A bullish session — buyers are dominant and institutional flow is upward",
          "Price is about to break down sharply",
        ],
        correctIndex: 2,
        explanation: "When price stays above VWAP all session, buyers are outperforming the average — the day is bullish. Pullbacks to VWAP in this scenario are buying opportunities as institutions accumulate below their average price benchmark.",
      },
    ],
  },

  {
    id: "fair-value-gaps",
    title: "Fair Value Gaps (FVG)",
    description: "Discover why price is magnetically drawn back to fill gaps it leaves behind — and how to trade these high-probability zones the way institutional traders do.",
    difficulty: "Advanced",
    duration: "12 min",
    explanation:
      "A Fair Value Gap (FVG) — also called a price imbalance — occurs when price moves so aggressively in one direction that the market skips past certain prices entirely, leaving a gap in the order book where one side (buyers or sellers) never had a chance to participate. Because markets are constantly seeking equilibrium between buyers and sellers, price has a statistical tendency to return to these imbalance zones to 'fill' them — allowing the other side to transact. This concept comes from ICT (Inner Circle Trader) methodology and is now widely used by professional price action traders, particularly in futures and forex markets.",
    concepts: [
      {
        title: "Identifying a Fair Value Gap",
        body: "An FVG is identified using three consecutive candles. A Bullish FVG occurs when: Candle 1 is bearish. Candle 2 is a large bullish candle (the aggressive move). Candle 3 opens and there is a gap between the high of Candle 1 and the low of Candle 3 — the body of Candle 2 spans this gap, and neither Candle 1's high nor Candle 3's low overlap into it. This untraded zone is the Bullish FVG. A Bearish FVG is the mirror: Candle 2 is a large bearish displacement, and the gap exists between the low of Candle 1 and the high of Candle 3.",
      },
      {
        title: "Why Price Returns to FVGs",
        body: "FVGs are areas where the market was 'inefficient' — one side of participants (buyers or sellers) was unable to transact at those prices due to the speed of the move. Market makers and institutional algorithms are programmed to return price to these areas to achieve price delivery at equilibrium. This means FVGs act as high-probability magnet zones. Once price fills an FVG (trades back through the gap), the imbalance is resolved and the zone loses its significance. Unfilled FVGs on higher timeframes (daily, weekly) tend to be the strongest, as more volume was excluded from those price levels.",
      },
      {
        title: "Trading the FVG Retest",
        body: "The primary trade setup around FVGs is the retest: price makes an aggressive impulse move, leaving an FVG behind. You wait for price to pull back into the FVG zone. Entry is within the FVG — ideally at the 50% midpoint of the gap, called the 'Equilibrium.' Your stop goes beyond the far edge of the FVG (full invalidation). Target is the high/low of the original impulse move, or the next structural level. The key filter: the FVG must exist in the direction of the higher-timeframe trend. A bullish FVG should only be bought if the higher-timeframe bias is bullish — this is where MTF analysis and FVGs combine powerfully.",
      },
    ],
    example:
      "NQ (Nasdaq futures) is in an uptrend on the hourly chart. Price drops for two candles, then rips upward with a massive 150-point bullish candle that creates an FVG: the high of the prior candle is at 18,240 and the low of the following candle is at 18,310 — leaving a 70-point FVG zone between 18,240 and 18,310 that price never traded through during the impulse. Price continues to 18,500 before pulling back. As it retraces toward the FVG zone, a trader watches for price to enter the zone and show a bullish reaction — a rejection wick, a bullish engulfing — confirming buy intent. Entry at 18,280 (midpoint), stop below 18,240 (bottom of FVG), target 18,500 (prior high).",
    questions: [
      {
        question: "What creates a Fair Value Gap on a chart?",
        options: [
          "A Doji candle with equal open and close",
          "Three consecutive candles where the middle candle moves so aggressively that it leaves a gap between candle 1's high and candle 3's low that price never traded through",
          "Two candles of the same size closing in the same direction",
          "A breakout above a resistance level with high volume",
        ],
        correctIndex: 1,
        explanation: "An FVG is created by an aggressive three-candle move: the middle candle (the impulse) moves so fast that it leaves an untouched price zone between the first and third candle. That untraded zone is where the imbalance — and future price attraction — exists.",
      },
      {
        question: "Why does price tend to return to Fair Value Gaps?",
        options: [
          "Retail traders have programmed bots to buy at these levels",
          "FVGs have no statistical tendency — returns are random",
          "Markets seek equilibrium: FVGs represent areas where one side couldn't transact, and institutional algorithms price-deliver back to resolve the imbalance",
          "FVGs only form on earnings days",
        ],
        correctIndex: 2,
        explanation: "FVGs represent market inefficiency — one side (buyers or sellers) was excluded from transacting at those prices. Market makers and institutional order flow systematically return price to these zones to achieve 'balanced' delivery. This creates the high-probability fill tendency.",
      },
      {
        question: "Where is the ideal entry within an FVG zone?",
        options: [
          "At the very bottom of the gap (full fill required)",
          "At the 50% midpoint of the gap — called Equilibrium",
          "Above the top of the gap",
          "FVG entries should always be market orders at the open",
        ],
        correctIndex: 1,
        explanation: "The 50% midpoint of the FVG — the Equilibrium — is considered the optimal entry point. It balances getting a good price (not chasing the edge) with the reality that price often only partially fills a gap before reversing. A stop below the full gap provides defined risk.",
      },
      {
        question: "What makes a higher-timeframe FVG more significant than a lower-timeframe one?",
        options: [
          "Higher-timeframe FVGs are always filled within the same day",
          "Lower timeframe FVGs are more important",
          "Higher-timeframe FVGs represent zones where more volume was excluded — institutional players of greater size were unable to transact, creating stronger magnetic pull",
          "Timeframe doesn't affect FVG significance",
        ],
        correctIndex: 2,
        explanation: "Daily and weekly FVGs are formed by moves that excluded enormous volume. The larger the volume excluded, the stronger the market's pressure to return and fill the imbalance. Daily FVGs often draw price from hundreds of points away before being resolved.",
      },
      {
        question: "What is the critical filter for trading a Bullish FVG?",
        options: [
          "RSI must be below 30 when price enters the gap",
          "The FVG must exist in the direction of the higher-timeframe trend — only buy bullish FVGs in an overall uptrend",
          "Bullish FVGs can be traded in any direction at any time",
          "Volume must exceed the 20-day average for the FVG to be valid",
        ],
        correctIndex: 1,
        explanation: "An FVG is a tool for entry — it needs a directional thesis behind it. A bullish FVG in a downtrend is a trap; a bullish FVG that aligns with higher-timeframe bullish bias and acts as a pullback entry is a high-probability opportunity. Always filter FVGs through higher-timeframe context.",
      },
    ],
  },

  {
    id: "order-blocks",
    title: "Order Blocks",
    description: "Identify exactly where institutions placed their large orders — and position yourself to benefit when price returns to those precise zones.",
    difficulty: "Advanced",
    duration: "13 min",
    explanation:
      "An order block is a specific candlestick or zone that represents where large institutional orders were placed before a significant price move. The concept, popularized by ICT (Inner Circle Trader), is rooted in how institutions operate: because they trade enormous size, they can't fill an entire position at one price — they work their orders over time. An order block marks the last area of institutional activity before price displaced aggressively. When price pulls back to this zone, it often finds significant support or resistance — because the institution is likely adding to their original position at those same price levels.",
    concepts: [
      {
        title: "Identifying Bullish Order Blocks",
        body: "A Bullish Order Block is the last bearish (red) candle or cluster of bearish candles immediately before a strong bullish impulse move. The logic: institutions were quietly accumulating long positions disguised within that bearish candle's range. Once accumulation was complete, they drove price aggressively higher. When price returns to the zone covered by that last bearish candle (the order block), you're returning to their original buy zone — and they'll defend it by buying more. The order block zone is typically defined by the high and low (or just the body) of that last bearish candle before the impulse.",
      },
      {
        title: "Identifying Bearish Order Blocks",
        body: "A Bearish Order Block is the last bullish (green) candle or cluster of bullish candles immediately before a strong bearish impulse move. Institutions were distributing (selling) their positions within that bullish candle, waiting for retail traders to buy into the move — then they drove price sharply lower. When price returns to this zone, institutions will often add to their short positions, creating resistance. The bearish order block zone is defined by the range of the last bullish candle before the bearish displacement. Mitigation occurs when price returns to the order block; once mitigated, the zone loses its strength.",
      },
      {
        title: "Order Block Confluence & Mitigation",
        body: "Order blocks are most powerful when they align with other key levels: a bullish order block that sits inside an FVG, at a major support level, or at a higher-timeframe structure low becomes a high-confluence entry zone. 'Mitigation' is when price returns to the order block and the institutional orders within it are filled — at which point the order block is considered spent and should no longer be treated as a strong level. Valid unmitigated order blocks are your target entry zones. To confirm an order block entry, look for a reaction within the zone: a rejection candle, bullish engulfing, or structural shift on a lower timeframe before entering.",
      },
    ],
    example:
      "ES (S&P 500 futures) has been consolidating around 5,100. Suddenly, a single large red candle at 5,095 precedes a violent bullish impulse that pushes price to 5,150 in minutes — this is the signature of institutional buying. The red candle at 5,095–5,100 is the Bullish Order Block. Price runs to 5,150, pauses, and begins pulling back. As price returns to 5,095–5,100 (the order block), a trader watches for a bullish response. A bullish engulfing forms on the 5-minute chart right inside the order block zone. Entry: 5,100. Stop: below 5,090 (below the order block). Target: 5,150 (prior high). The logic: you're buying where the institution bought, betting they'll defend and extend their position.",
    questions: [
      {
        question: "What is the definition of a Bullish Order Block?",
        options: [
          "The first green candle in an uptrend",
          "The last bearish candle immediately before a strong bullish impulse move — representing institutional accumulation before the drive higher",
          "Any support zone identified on a daily chart",
          "A gap in price created by an earnings report",
        ],
        correctIndex: 1,
        explanation: "A Bullish Order Block is the last bearish candle (or cluster) before an aggressive upward move. Institutions hid their buying within that bearish candle — when price returns to it, they tend to add more long exposure, creating strong support in that zone.",
      },
      {
        question: "What does 'mitigation' mean in the context of order blocks?",
        options: [
          "Price breaks through the order block and never returns",
          "The order block is confirmed on a higher timeframe",
          "Price returns to the order block zone and fills the institutional orders within it — the zone is now 'spent' and loses its strength",
          "Price reaches the order block but is rejected immediately",
        ],
        correctIndex: 2,
        explanation: "An order block remains valid until it's mitigated — meaning price has returned and the original institutional orders within that zone have been filled. Once mitigated, the supply or demand that created the zone is consumed, and the block is no longer a reliable entry zone.",
      },
      {
        question: "A Bearish Order Block is found:",
        options: [
          "At the bottom of a downtrend",
          "As the last bullish candle immediately before a strong bearish impulse move — where institutions were distributing (selling) into retail buying",
          "At any resistance level on a daily chart",
          "After three consecutive red candles",
        ],
        correctIndex: 1,
        explanation: "A Bearish Order Block is the last green candle before a sharp drop. Institutions used retail buying interest in that bullish candle as an opportunity to sell large positions. When price returns to that zone, they add to their shorts — creating resistance.",
      },
      {
        question: "What makes an order block a 'high-confluence' entry?",
        options: [
          "An order block is always high-confluence regardless of location",
          "When the order block aligns with additional key factors: an FVG, a major structural level, or higher-timeframe support/resistance",
          "Order blocks only matter on the 1-minute chart",
          "High confluence means the candle was very large",
        ],
        correctIndex: 1,
        explanation: "A bullish order block that sits inside an FVG, at a weekly support level, and within a higher-timeframe uptrend creates multiple layers of confluence. Each additional factor increases the probability of a strong institutional reaction at that zone.",
      },
      {
        question: "How should you confirm an order block entry?",
        options: [
          "Enter immediately as soon as price touches the order block zone",
          "Wait for a lower-timeframe reaction within the zone — a rejection candle, bullish engulfing, or structural shift — before entering",
          "Place a limit order at the exact midpoint of the candle",
          "Order blocks should always be traded with market orders at the open",
        ],
        correctIndex: 1,
        explanation: "Blindly entering the moment price touches an order block is risky — price can wick through it before reversing. Waiting for a lower-timeframe confirmation (a bullish reaction candle, a structural shift) within the zone significantly improves entry precision and reduces the chance of catching a falling knife.",
      },
    ],
  },

  {
    id: "trade-management",
    title: "Trade Management & Scaling",
    description: "Entries get you in — management determines how much you keep. Learn the professional techniques for protecting profits, scaling out, and letting winners run.",
    difficulty: "Advanced",
    duration: "11 min",
    explanation:
      "Trade management is the set of decisions you make after entering a trade: when to move your stop, when to take partial profits, how to trail your stop, and when to add to a winning position. Most traders focus almost entirely on finding entries — but professional traders know that management often determines more of their outcome than the entry itself. A perfect entry with poor management can turn a winner into a loser. A mediocre entry with excellent management can still produce strong profits. Mastering trade management separates consistently profitable traders from those who give back their gains.",
    concepts: [
      {
        title: "Break-Even Stops & Protecting Capital",
        body: "Moving your stop to break-even (your entry price) eliminates the risk of a losing trade the moment price moves in your favor sufficiently. The question is when. Moving to break-even too early often gets you stopped out by normal market noise before the real move begins. A professional rule: only move to break-even after price has reached at least 1R (the distance of your initial risk) in profit. Some traders use a structural trigger: move to break-even after price breaks a significant level or makes a new swing high/low in your direction. The goal is 'free trade status' — you can no longer lose, only win or break even.",
      },
      {
        title: "Scaling Out at Partial Targets",
        body: "Scaling out means closing a portion of your position at an intermediate target while leaving the remainder to run further. Common approaches: close 50% at 1R or the first key structural level, move stop to break-even on the remainder, and let it run to the full target. This reduces emotional pressure — once you've taken a partial profit, you're 'playing with house money' on the rest. Another approach: scale out in thirds — 1/3 at 1R (first target), 1/3 at 2R (second target), let 1/3 run with a trailing stop. Scaling out is particularly effective in volatile markets where price often returns to key levels before continuing.",
      },
      {
        title: "Trailing Stops & Letting Winners Run",
        body: "A trailing stop moves your stop loss progressively in the direction of the trade as price advances — locking in profits while keeping you in the trade if it continues. Structural trailing: move your stop to just below each new swing low (in a long trade) as price makes new highs. This keeps you in the trend until the structure breaks. ATR-based trailing: use a multiple of the Average True Range (e.g., 2x ATR) as your trailing distance — adapts to market volatility automatically. The psychological challenge: never move your stop backwards to give the trade 'more room.' That is a sure path to turning winners into losers. Define your trailing method before entering the trade and stick to it.",
      },
    ],
    example:
      "You enter long on NQ at 18,400 with a stop at 18,340 (60-point risk = 1R). Your full target is 18,640 (4R). At 18,460 (1R profit), you close 50% of the position and move the stop to break-even at 18,400 on the remaining 50%. At 18,520 (2R), you move the stop to 18,460, locking in a minimum 1R on the remaining position. You trail the stop under each new swing low as price pushes higher. Price eventually reaches 18,610 before pulling back, stopping you out on the remaining position at 18,560. Result: 1R booked on the partial + roughly 2.7R on the runner — average of ~1.85R from a trade that only had to move 60 points from entry to put capital at risk.",
    questions: [
      {
        question: "What does 'break-even stop' mean in trade management?",
        options: [
          "Setting your stop at a recent swing low regardless of entry price",
          "Moving your stop loss to your exact entry price — eliminating the possibility of a loss on that trade",
          "Closing the entire position when price reaches your entry",
          "Adding to your position when price returns to your entry",
        ],
        correctIndex: 1,
        explanation: "A break-even stop is set at your original entry price. Once price has moved enough in your favor, you move the stop there — now the worst outcome is a flat trade (no profit, no loss). This gives you 'free trade status' where you can only win or scratch.",
      },
      {
        question: "When is generally the right time to move your stop to break-even?",
        options: [
          "Immediately after entering the trade",
          "Only after the trade reaches its final target",
          "After price has moved at least 1R in your favor — giving the trade room to breathe without random noise stopping you out",
          "After holding for at least 24 hours",
        ],
        correctIndex: 2,
        explanation: "Moving to break-even too early gets you whipsawed by normal volatility. Waiting until price has moved 1R in your favor (equal to your initial risk) means the trade has shown real directional conviction before you eliminate your downside.",
      },
      {
        question: "What is the primary psychological benefit of scaling out (taking partial profits)?",
        options: [
          "It guarantees the full target is reached",
          "Once partial profits are secured, the emotional pressure of the trade drops significantly — you're playing with house money on the remainder",
          "Scaling out always produces more profit than holding the full position",
          "It eliminates the need for a stop loss",
        ],
        correctIndex: 1,
        explanation: "When you've locked in partial profits and moved the stop to break-even, the psychological dynamic of the trade changes completely. You've already 'won' something — the remaining position is pure upside. This makes it much easier to hold through volatility without panic-closing.",
      },
      {
        question: "What is a structural trailing stop?",
        options: [
          "A fixed dollar amount that follows price at a set distance",
          "Moving your stop to just below each successive new swing low (in a long trade) as price makes new highs — staying in the trend until structure breaks",
          "A stop loss based on the ATR indicator",
          "A stop that only moves at the end of each trading session",
        ],
        correctIndex: 1,
        explanation: "Structural trailing uses the market's own price structure to manage the trade. In an uptrend, each new swing low is higher than the last — moving your stop under the most recent swing low means you stay in the trade as long as the uptrend structure is intact. Only when structure breaks (new swing low fails) are you stopped out.",
      },
      {
        question: "What is the cardinal rule about moving stops backward in trade management?",
        options: [
          "Always give the trade more room by moving the stop further away if price is close to it",
          "Never move your stop backward (away from your target) — it turns a managed risk into an undefined risk and is how winners become losers",
          "Moving the stop backward is acceptable if fundamentals support the trade",
          "Stops can be moved backward once per trade if necessary",
        ],
        correctIndex: 1,
        explanation: "Moving your stop backward — away from your target and further from your entry — is the single most dangerous trade management mistake. It means your original risk assessment was wrong but you're refusing to accept it. Define your stop before entry and only ever move it in the direction of profit, never against it.",
      },
    ],
  },
];
