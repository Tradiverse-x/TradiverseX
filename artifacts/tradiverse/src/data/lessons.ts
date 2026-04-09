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
];
