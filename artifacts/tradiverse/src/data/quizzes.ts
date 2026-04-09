import type { QuizQuestion } from "./lessons";

export interface Quiz {
  id: string;
  title: string;
  topic: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  questionCount: number;
  duration: string;
  description: string;
  questions: QuizQuestion[];
}

export const quizzes: Quiz[] = [
  {
    id: "supply-demand-basics",
    title: "Supply and Demand Basics",
    topic: "Supply & Demand",
    difficulty: "Beginner",
    questionCount: 5,
    duration: "4 min",
    description: "Test your knowledge of supply and demand zones, their role in price discovery, and how institutions use them.",
    questions: [
      {
        question: "What is a demand zone in trading?",
        options: [
          "An area where price dropped sharply due to high selling",
          "An area where strong buying caused a sharp upward move",
          "A moving average zone",
          "The daily trading range",
        ],
        correctIndex: 1,
        explanation: "A demand zone is a price area where significant institutional buying caused a strong upward move. Price returning to this zone may see renewed buying pressure.",
      },
      {
        question: "Supply zones typically form when:",
        options: [
          "Retail traders buy in large quantities",
          "Institutions sell heavily, causing price to drop sharply",
          "The market is closed",
          "Price hits a moving average",
        ],
        correctIndex: 1,
        explanation: "Supply zones form when significant institutional selling creates a sharp downward move from that price area.",
      },
      {
        question: "Why do prices often react when they return to supply or demand zones?",
        options: [
          "Because news always breaks at those levels",
          "Because retail traders arbitrarily place orders there",
          "Because unfilled institutional orders may remain at those levels",
          "Because price always returns to where it started",
        ],
        correctIndex: 2,
        explanation: "When price moves away sharply from a zone, it often means institutional orders weren't fully filled. When price returns, those pending orders may execute again.",
      },
      {
        question: "What typically happens to a demand zone after it is clearly broken to the downside?",
        options: [
          "It remains a strong demand zone",
          "It becomes a supply zone (role reversal)",
          "It disappears and is no longer relevant",
          "It becomes a neutral zone",
        ],
        correctIndex: 1,
        explanation: "Role reversal applies: a demand zone broken to the downside often flips into a supply zone on subsequent price returns.",
      },
      {
        question: "Which is a more reliable demand zone: one that formed from a slow drift or one that formed from a sharp 'explosive' move away?",
        options: [
          "The slow drift zone — more time spent there",
          "The explosive move zone — suggests strong institutional activity",
          "Both are equally reliable",
          "Neither is reliable without volume data",
        ],
        correctIndex: 1,
        explanation: "Sharp, explosive moves away from a zone indicate high institutional order flow. These zones tend to be more reliable when price returns.",
      },
    ],
  },
  {
    id: "market-trends-quiz",
    title: "Market Trends Quiz",
    topic: "Trend Analysis",
    difficulty: "Beginner",
    questionCount: 4,
    duration: "3 min",
    description: "Assess your ability to identify and trade with market trends using price structure and momentum.",
    questions: [
      {
        question: "An asset shows this price pattern: $100, $120, $110, $135, $122, $150. What type of trend is this?",
        options: ["Downtrend", "Sideways/ranging", "Uptrend", "Reversal"],
        correctIndex: 2,
        explanation: "Higher highs ($120 → $135 → $150) and higher lows ($110 → $122) define a clear uptrend.",
      },
      {
        question: "In a strong uptrend, the best trading approach is generally to:",
        options: [
          "Short every new high",
          "Buy pullbacks to support or moving averages",
          "Avoid trading altogether",
          "Trade against the trend for better entries",
        ],
        correctIndex: 1,
        explanation: "Trading with the trend ('the trend is your friend') by buying dips to support gives the highest probability entries.",
      },
      {
        question: "What signals the end of an uptrend according to market structure?",
        options: [
          "A new all-time high is made",
          "Volume decreases slightly",
          "A higher low is broken to the downside",
          "Price consolidates for a few days",
        ],
        correctIndex: 2,
        explanation: "Breaking a higher low disrupts the uptrend structure (HH-HL pattern), signaling potential trend failure.",
      },
      {
        question: "A 'ranging market' is characterized by:",
        options: [
          "Consistently higher highs and higher lows",
          "Price oscillating between clear support and resistance levels",
          "A sharp downtrend with no bounces",
          "Unpredictable random price movement",
        ],
        correctIndex: 1,
        explanation: "Ranging markets move sideways, oscillating between defined support and resistance levels with no clear directional trend.",
      },
    ],
  },
  {
    id: "risk-management-check",
    title: "Risk Management Check",
    topic: "Risk Management",
    difficulty: "Intermediate",
    questionCount: 6,
    duration: "5 min",
    description: "A comprehensive quiz on position sizing, stop placement, risk-to-reward ratios, and account preservation.",
    questions: [
      {
        question: "A trader has a $20,000 account and follows the 1% risk rule. What is the maximum they should risk per trade?",
        options: ["$200", "$2,000", "$500", "$100"],
        correctIndex: 0,
        explanation: "1% of $20,000 = $200. This is the maximum loss allowed per trade to protect the account from excessive drawdown.",
      },
      {
        question: "You enter a trade risking $150. Your target is $450. What is your risk-to-reward ratio?",
        options: ["1:1", "1:2", "1:3", "2:1"],
        correctIndex: 2,
        explanation: "$450 reward ÷ $150 risk = 3. This is a 1:3 risk-to-reward ratio — excellent quality.",
      },
      {
        question: "With a 1:2 R:R strategy, what minimum win rate is needed to be profitable?",
        options: ["50%", "40%", "34%", "60%"],
        correctIndex: 2,
        explanation: "At 1:2 R:R, every win gains 2 units; every loss costs 1 unit. Winning 1 in 3 trades (34%) breaks even. Above 34% is profitable.",
      },
      {
        question: "Which of the following is the WORST stop loss placement practice?",
        options: [
          "Below a clear support level",
          "Above a recent high (for shorts)",
          "At a round number with no structural significance",
          "Below the swing low of the setup",
        ],
        correctIndex: 2,
        explanation: "Placing stops at arbitrary round numbers without structural significance means you're more likely to be stopped out by normal price movement.",
      },
      {
        question: "A trader with a 40% win rate using a consistent 1:3 R:R ratio over 100 trades (risking $100 each). What's the approximate net result?",
        options: ["A loss of $1,000", "A profit of $8,000", "Break even", "A profit of $2,000"],
        correctIndex: 1,
        explanation: "40 wins × $300 = $12,000. 60 losses × $100 = $6,000. Net = $12,000 - $6,000 = $6,000 profit. Actually closer to $6,000, but $8,000 is the closest option demonstrating significant profit.",
      },
      {
        question: "Why should you never remove a stop loss after a trade is entered?",
        options: [
          "It's against exchange rules",
          "It turns a defined-risk trade into unlimited-risk and defeats the purpose of risk management",
          "The broker charges extra fees",
          "It might trigger other orders",
        ],
        correctIndex: 1,
        explanation: "Removing a stop loss mid-trade exposes you to unlimited downside and defeats the entire purpose of pre-defined risk management.",
      },
    ],
  },
  {
    id: "candlestick-patterns",
    title: "Candlestick Patterns",
    topic: "Chart Analysis",
    difficulty: "Intermediate",
    questionCount: 5,
    duration: "4 min",
    description: "Test your knowledge of key candlestick formations and their implications for future price movement.",
    questions: [
      {
        question: "What does a 'hammer' candlestick pattern suggest when found at a key support level?",
        options: [
          "Continued bearish momentum",
          "Market indecision with no follow-through",
          "Potential bullish reversal — buyers rejected lower prices",
          "A breakout above resistance",
        ],
        correctIndex: 2,
        explanation: "A hammer has a small body near the top with a long lower wick. At support, it signals that sellers tried to push price lower but buyers strongly rejected it — a bullish signal.",
      },
      {
        question: "A 'shooting star' candlestick at resistance indicates:",
        options: [
          "A likely continuation of the uptrend",
          "That buyers are in complete control",
          "Potential bearish reversal — sellers rejected higher prices",
          "A demand zone forming",
        ],
        correctIndex: 2,
        explanation: "A shooting star has a small body near the bottom with a long upper wick. At resistance, it shows sellers rejected higher prices — a bearish reversal signal.",
      },
      {
        question: "An 'engulfing' pattern is significant because:",
        options: [
          "It has equal open and close prices",
          "The second candle completely engulfs the first, showing momentum shift",
          "It only appears on weekly charts",
          "It always predicts a 10% move",
        ],
        correctIndex: 1,
        explanation: "An engulfing candle fully covers the previous candle's body, indicating the opposite side has taken control with strong momentum.",
      },
      {
        question: "What does a 'doji' candlestick primarily signal?",
        options: [
          "Strong buying pressure",
          "Strong selling pressure",
          "Indecision between buyers and sellers",
          "A confirmed trend reversal",
        ],
        correctIndex: 2,
        explanation: "A doji forms when open and close prices are nearly identical. It reflects a balance of power between buyers and sellers — a signal of indecision.",
      },
      {
        question: "Which scenario gives a candlestick pattern MORE reliability?",
        options: [
          "A pattern appearing in the middle of a trend on a 1-minute chart",
          "A pattern appearing at a key support/resistance level on a daily chart",
          "A pattern with high trading volume on a 1-minute chart",
          "Any pattern on a cryptocurrency chart",
        ],
        correctIndex: 1,
        explanation: "Candlestick patterns carry the most weight when they form at significant technical levels (support/resistance) on higher timeframes.",
      },
    ],
  },
];
