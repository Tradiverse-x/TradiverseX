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
];
