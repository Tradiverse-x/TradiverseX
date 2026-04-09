import type { QuizQuestion } from "./lessons";

export interface CombineLesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  isFreePreview?: boolean;
  explanation: string;
  concepts: { title: string; body: string }[];
  example: string;
  visual?: string;
  questions: QuizQuestion[];
}

export const combineProgram: CombineLesson[] = [
  {
    id: "what-is-a-combine",
    title: "What Is a Combine?",
    description: "Understand what a prop firm combine is, why it exists, and what passing it means for your trading career.",
    duration: "6 min",
    isFreePreview: true,
    visual: "combine-overview",
    explanation: "A combine (also called an evaluation or challenge) is a performance test offered by proprietary trading firms. To receive a funded account, traders must prove they can manage risk and generate profit within specific rules over a set evaluation period. Passing a combine means the firm trusts you enough to trade their capital.",
    concepts: [
      {
        title: "Why Firms Use Combines",
        body: "Prop firms use combines to filter disciplined traders from gamblers. They need to know you can follow rules, manage risk, and be consistent — because they're trusting you with their money. The combine is designed to simulate real trading pressure.",
      },
      {
        title: "Typical Combine Requirements",
        body: "Most combines require: reaching a profit target (e.g. +$3,000 on a $50k account), staying within daily loss limits (DLL), not hitting the max loss limit (MLL), trading for a minimum number of days, and following position size rules. All must be met simultaneously.",
      },
      {
        title: "What Happens When You Pass",
        body: "After passing, you receive a funded account — often on simulated or live markets. Profits split (commonly 80/20 or 90/10 in the trader's favor). Losses are covered by the firm up to the MLL. Some firms offer 'sim funded' accounts; others trade with real capital.",
      },
    ],
    example: "TopStep offers a $50,000 combine. Profit target: $3,000. DLL: $1,000. Trailing drawdown starts at $2,000. You have unlimited days to reach the target without breaking either loss rule. This structure ensures only disciplined traders receive funding.",
    questions: [
      {
        question: "What is the primary purpose of a prop firm combine?",
        options: ["To teach traders new strategies", "To filter disciplined traders who can manage risk from those who cannot", "To generate revenue through subscription fees only", "To provide free trading education"],
        correctIndex: 1,
        explanation: "Combines exist to identify traders who can manage risk consistently — because the firm will be trusting them with real capital.",
      },
      {
        question: "Which of the following must typically be satisfied simultaneously during a combine?",
        options: ["Only the profit target", "Only the DLL rule", "Profit target AND staying within DLL AND not breaching MLL", "Trading every single day"],
        correctIndex: 2,
        explanation: "All rules must be met at the same time — you cannot breach the DLL even if you hit the profit target on the same day.",
      },
      {
        question: "After passing a combine, what does the trader typically receive?",
        options: ["A certificate of completion", "A funded trading account with a profit split", "Full ownership of the firm's capital", "A guaranteed salary"],
        correctIndex: 1,
        explanation: "Passing earns you a funded account, where profits are split (typically 80-90% to the trader). Losses up to the MLL are covered by the firm.",
      },
    ],
  },
  {
    id: "daily-loss-limit",
    title: "Daily Loss Limit (DLL)",
    description: "Master the most misunderstood combine rule — the daily loss limit — and learn exactly how it triggers.",
    duration: "7 min",
    visual: "dll-mll",
    explanation: "The Daily Loss Limit (DLL) is the maximum amount your account can lose in a single trading day before you are automatically stopped — or your account is breached. It resets every day. This is the rule that eliminates most combine traders, not because they are bad traders, but because they don't fully understand how it works.",
    concepts: [
      {
        title: "How DLL Is Calculated",
        body: "DLL is typically measured from your account's starting balance for the day (or your current equity). Example: $50k account with a $1,000 DLL. If you start the day at $51,200, you cannot lose more than $1,000 from that point — meaning your account cannot drop below $50,200 that day. DLL resets each morning.",
      },
      {
        title: "Unrealized vs Realized Losses",
        body: "Critical detail: most firms count OPEN positions against your DLL. If you hold a losing position worth -$800, even if it's not closed, you're $800 toward your DLL. This catches traders off-guard when they have open drawdown and then add to losing positions.",
      },
      {
        title: "DLL Trap — The Double-Down Mistake",
        body: "The most common DLL failure: you lose $400, panic, double your position size trying to recover, lose another $600 — account breached. The DLL forces you to accept a losing day and stop, rather than revenge trade. The firm's most important rule is: live to trade another day.",
      },
    ],
    example: "Account: $50,000. DLL: $1,000. You take 2 losing trades: -$400, then -$350. You now have $250 of DLL remaining. Any additional open or closed loss of $250 will breach the DLL. At this point, the correct decision is to STOP trading for the day — protecting tomorrow's clean slate.",
    questions: [
      {
        question: "When does the Daily Loss Limit (DLL) typically reset?",
        options: ["After each trade", "Every week", "Every trading day (morning)", "Only after a winning day"],
        correctIndex: 2,
        explanation: "The DLL resets each trading day, giving you a fresh start every morning — but also a fresh set of rules to respect.",
      },
      {
        question: "If a firm counts unrealized losses toward the DLL, what does this mean?",
        options: ["Only closed trades count toward the limit", "Open losing positions also count against your daily limit", "The DLL only applies to futures contracts", "Unrealized gains offset the DLL"],
        correctIndex: 1,
        explanation: "Many firms count open (unrealized) drawdown against your DLL, not just closed losses — a critical detail that catches traders off guard.",
      },
      {
        question: "You have a $1,000 DLL and have already lost $750. What is the correct action?",
        options: ["Double your position size to recover quickly", "Take one more trade with full size", "Stop trading for the day — only $250 of DLL remains", "Switch to a different asset class"],
        correctIndex: 2,
        explanation: "With only $250 remaining in DLL, the highest-probability decision is to stop for the day. Protect your combine for tomorrow.",
      },
    ],
  },
  {
    id: "max-loss-limit",
    title: "Max Loss Limit (MLL)",
    description: "Understand the MLL — the hard floor that ends your combine permanently — and how to stay far above it.",
    duration: "7 min",
    visual: "dll-mll",
    explanation: "The Max Loss Limit (MLL) is the overall maximum amount your account can draw down from its starting balance before the combine ends permanently. Unlike the DLL which resets daily, the MLL is a permanent threshold. Hitting the MLL is an instant failure with no reset — the combine is over.",
    concepts: [
      {
        title: "MLL Is Permanent — DLL Is Daily",
        body: "The MLL does not reset. If your $50k account has an MLL of $2,500, your account must never drop below $47,500 — ever. Meanwhile, the DLL ($1,000) resets each day. You must always track both simultaneously. Most traders who fail combines hit the MLL after a series of bad DLL days.",
      },
      {
        title: "Trailing Drawdown vs Static MLL",
        body: "Some firms use a static MLL (fixed from the starting balance). Others use a trailing MLL that moves up as your profits grow — but never moves down. Example: start at $50k, trailing drawdown of $2k. You grow to $52k → your MLL floor moves to $50k. You grow to $55k → floor moves to $53k. Profits raise your floor.",
      },
      {
        title: "Buffer Strategy",
        body: "Professional combine traders maintain a mental buffer above the MLL. If your MLL floor is $47,500, treat $49,000 as your personal hard stop. This gives you room to absorb variance without accidentally triggering the MLL. Never work close to the edge.",
      },
    ],
    example: "Account: $50,000. MLL: $2,500 (static). Your floor is $47,500. After 3 losing days: Day 1 -$800, Day 2 -$600, Day 3 -$900 = cumulative loss of $2,300. You now have only $200 above your MLL. Any loss — even $200 — ends the combine. Buffer management would have caught this.",
    questions: [
      {
        question: "How is the MLL different from the DLL?",
        options: [
          "They are the same thing",
          "DLL resets daily; MLL is a permanent limit that ends the combine if breached",
          "MLL resets weekly; DLL is permanent",
          "DLL only applies to futures; MLL applies to stocks",
        ],
        correctIndex: 1,
        explanation: "The DLL gives you a daily reset. The MLL is permanent — once you hit it, the combine is over regardless of your remaining profit target progress.",
      },
      {
        question: "With a trailing MLL, what happens to your floor as you grow profits?",
        options: [
          "The floor stays fixed at the starting balance",
          "The floor decreases to give you more room",
          "The floor rises with your profits, locking in a higher safety level",
          "The trailing MLL disappears once you hit the profit target",
        ],
        correctIndex: 2,
        explanation: "A trailing MLL rises as profits grow — protecting the firm from giving back gains. Once raised, the floor never comes back down.",
      },
      {
        question: "What is a 'buffer strategy' in the context of combine MLL management?",
        options: [
          "Trading with oversized positions near the MLL floor",
          "Setting your personal hard stop above the actual MLL to avoid accidentally breaching it",
          "Averaging down to recover losses before the MLL is hit",
          "Only trading for 2 hours per day",
        ],
        correctIndex: 1,
        explanation: "Setting a personal stop-loss above the MLL floor protects against variance accidentally triggering the permanent failure threshold.",
      },
    ],
  },
  {
    id: "trailing-drawdown",
    title: "Trailing Drawdown Explained",
    description: "Learn exactly how trailing drawdown moves, when it locks, and the critical difference between open and closed equity.",
    duration: "8 min",
    visual: "trailing-drawdown",
    explanation: "Trailing drawdown is one of the most nuanced rules in prop firm combines. Instead of a fixed floor, the MLL 'trails' your account's highest equity point. As your account grows, the floor rises — locking in profits. But this also means early profits can raise your floor before you've stabilized — creating a trap.",
    concepts: [
      {
        title: "How Trailing Drawdown Moves",
        body: "Start: $50k account, $2k trailing drawdown → floor at $48k. You reach $52k → floor moves to $50k. You reach $54k → floor moves to $52k. The floor trails exactly $2k below your highest point. This means once you reach $52k, you can NEVER let the account drop below $50k again — even if it's from a new high.",
      },
      {
        title: "Open Equity Trap",
        body: "Critical: most firms trail based on highest OPEN equity — not just closed equity. If you have $52k on your open P&L (position hasn't closed yet), the floor may have already moved to $50k. Then if price reverses and you exit at $50.5k, your floor is already at $50k — leaving almost no room.",
      },
      {
        title: "EOD Locking (End of Day)",
        body: "Some firms only move the trailing floor based on end-of-day (EOD) closed equity. This is more forgiving — intraday open equity swings don't raise the floor. Always read the firm's exact rules to determine if trailing is real-time or EOD-based. This single detail can change your strategy significantly.",
      },
    ],
    example: "Trader starts at $50k with $2k trailing drawdown (EOD-based). Day 1: closes at $52k → floor raises to $50k. Day 2: a bad day, closes at $50,200 → only $200 above the floor. Day 3: one losing trade of $300 = FAIL. The EOD lock on Day 1 set a dangerous new floor. Lesson: don't run up fast early without a cushion strategy.",
    questions: [
      {
        question: "If trailing drawdown is $2,000 and your account peaks at $53,000, where is your new floor?",
        options: ["$50,000", "$51,000", "$48,000", "$53,000"],
        correctIndex: 1,
        explanation: "$53,000 peak minus $2,000 trailing drawdown = $51,000 floor. You can never let the account drop below $51,000.",
      },
      {
        question: "What is the 'open equity trap' with real-time trailing drawdown?",
        options: [
          "Your trades close before you want them to",
          "Open position profits raise the floor in real-time, then if price reverses your floor is already elevated",
          "The trailing drawdown stops working during market hours",
          "Open trades are exempt from drawdown calculations",
        ],
        correctIndex: 1,
        explanation: "If open position equity raises your peak, your floor rises in real-time. A reversal back can push you below a floor that was just set by an unrealized gain.",
      },
      {
        question: "What is an EOD-locked trailing drawdown, and why is it more forgiving?",
        options: [
          "It locks at end of day so intraday equity swings don't raise the floor",
          "It resets at end of day like the DLL",
          "It only counts losses, not gains",
          "It is identical to a static MLL",
        ],
        correctIndex: 0,
        explanation: "EOD-locking means the floor only adjusts based on where the account closes at day's end — intraday peaks don't move the floor, giving more flexibility during the trading session.",
      },
    ],
  },
  {
    id: "contract-sizing",
    title: "Contract Sizing — MES vs ES",
    description: "Understand the critical difference between micro and standard futures contracts, and how to size correctly for your combine.",
    duration: "7 min",
    visual: "contract-sizing",
    explanation: "Combine accounts are typically funded for futures trading. Understanding contract sizes is non-negotiable. Trading 1 ES contract when you should be trading 1 MES contract is a 10x leverage difference — and one of the fastest ways to blow a combine in a single trade.",
    concepts: [
      {
        title: "ES vs MES — The Core Difference",
        body: "The E-mini S&P 500 (ES) represents $50 per point. The Micro E-mini S&P 500 (MES) represents $5 per point — exactly 1/10th the size. If the ES moves 10 points, that's $500 per contract. The same 10-point move in MES is $50. This makes MES far more appropriate for smaller funded accounts and beginners learning combine risk management.",
      },
      {
        title: "Calculating Risk Per Contract",
        body: "Before entering, always calculate your risk in dollars: (Stop size in points) × (Dollar value per point) × (Number of contracts). Example: 5-point stop on 2 MES = 5 × $5 × 2 = $50 risk. Same stop on 2 ES = 5 × $50 × 2 = $500 risk. Always match your contract size to your DLL budget.",
      },
      {
        title: "Contract Limits in Combines",
        body: "Each combine tier has a maximum contract limit. A $50k combine might allow a max of 10 MES or 1 ES. Exceed this and your trade may be rejected. Never trade at maximum contracts on every trade — leave room for scaling and unexpected volatility. Many top combine passers use 1-3 MES contracts on a $50k account.",
      },
    ],
    example: "You have a $50k combine with a $1,000 DLL. You want to risk 5% of your DLL per trade = $50 risk. With a 10-point stop on MES: $50 ÷ ($5 × 10 points) = 1 MES contract. With the same stop on ES: $50 ÷ ($50 × 10 points) = 0.1 contracts — meaning 1 ES is already 10x too large. Always size down first.",
    questions: [
      {
        question: "How much is 1 point worth on a standard ES contract?",
        options: ["$5", "$10", "$50", "$100"],
        correctIndex: 2,
        explanation: "1 ES (E-mini S&P 500) contract = $50 per point. A 10-point move = $500 gain or loss per contract.",
      },
      {
        question: "What is the relationship between MES and ES?",
        options: ["MES is 5x smaller than ES", "MES is 10x smaller than ES", "MES is equal in value to ES", "MES is for commodities; ES is for indices"],
        correctIndex: 1,
        explanation: "MES (Micro E-mini) is exactly 1/10th the size of ES. MES = $5/point vs ES = $50/point.",
      },
      {
        question: "You have a $1,000 DLL and want to risk max $100 per trade with a 4-point stop. How many MES contracts should you trade?",
        options: ["5 MES", "1 ES", "5 contracts", "5 MES = $5 × 4pts × 5 = $100 ✓"],
        correctIndex: 3,
        explanation: "$100 risk ÷ (4 points × $5/point) = 5 MES contracts. Each contract risks $20, so 5 × $20 = $100 total risk.",
      },
    ],
  },
  {
    id: "how-traders-fail",
    title: "How Traders Fail Combines",
    description: "Learn the most common combine-killing mistakes so you can recognize and avoid them before they cost you an attempt.",
    duration: "8 min",
    visual: "combine-mistakes",
    explanation: "Studies from prop firms consistently show the same failure patterns across thousands of combine attempts. These are not random failures — they are predictable, avoidable mistakes that come from emotional trading and poor rule awareness. Understanding them is your first defense.",
    concepts: [
      {
        title: "Mistake 1: Revenge Trading After a Loss",
        body: "The single biggest combine killer. After a losing trade, traders increase size to 'get it back fast.' This burns through the DLL in one or two trades, leading to panic, more errors, and ultimately an MLL breach. The solution: after two consecutive losses, walk away from the screen for the day.",
      },
      {
        title: "Mistake 2: Overtrading Near the Profit Target",
        body: "Paradoxically, many traders fail when close to passing. At 80% of the profit target, the fear of losing it causes over-caution or over-aggression. Some take one massive trade to 'finish it' — and wipe out two weeks of progress. Treat the final stretch exactly like the first day.",
      },
      {
        title: "Mistake 3: Ignoring Market Conditions",
        body: "Forcing trades in choppy, low-volatility, or news-driven markets is a major cause of failure. Many combines are failed on days with major economic reports (FOMC, CPI, NFP) where moves are violent and unpredictable. Not every day is a good trading day — skipping bad conditions is a skill.",
      },
    ],
    example: "Case study: A trader is 2 days from passing a combine after 12 consistent days. An FOMC announcement reverses their position sharply. They hold the loss, hoping for reversal. The drawdown hits their DLL. They take an emotional revenge trade at double size. MLL breached. 14 days of work gone. The mistake: trading on FOMC day without a smaller risk plan.",
    questions: [
      {
        question: "What is 'revenge trading' in the context of a combine?",
        options: [
          "Trading with the same position size after a loss",
          "Increasing position size after a loss to recover quickly — the most common combine killer",
          "Switching to a different asset after a losing trade",
          "Taking a break after a loss",
        ],
        correctIndex: 1,
        explanation: "Revenge trading = increasing size after a loss to recover fast. This almost always makes things worse and burns through the DLL.",
      },
      {
        question: "Why do many traders fail when close to their profit target?",
        options: [
          "Because the market knows they are close to passing",
          "Fear or greed causes abnormal behavior — either over-aggressive or over-cautious trading",
          "The DLL becomes stricter near the profit target",
          "Prop firms change the rules near the target",
        ],
        correctIndex: 1,
        explanation: "The psychological pressure near the finish line causes most traders to deviate from their system — either rushing the target or freezing up.",
      },
      {
        question: "On high-impact news days (FOMC, CPI, NFP), what is the safest combine approach?",
        options: [
          "Trade larger to capitalize on the big move",
          "Skip the day or trade with significantly reduced size and tighter risk",
          "Only trade in the direction of the first move",
          "Double contracts to catch the spike",
        ],
        correctIndex: 1,
        explanation: "News events create violent, unpredictable moves that can breach both DLL and MLL in minutes. Reduced size or no trading is the professional approach.",
      },
    ],
  },
  {
    id: "how-to-pass",
    title: "How to Pass Your Combine",
    description: "The exact framework — consistency, sizing, patience, and rules — that top combine passers use.",
    duration: "9 min",
    explanation: "Passing a combine is less about being a brilliant trader and more about being a disciplined one. The firms are not testing your ability to make massive gains — they are testing whether you can follow rules under pressure. The traders who consistently pass treat the combine like a job, not a casino.",
    concepts: [
      {
        title: "The Consistency Model",
        body: "Instead of targeting the full profit target in a few days, aim to build it slowly over 15-20 days. Target $150-$200/day on a $50k combine rather than $600. This creates a statistical cushion — even a bad day or two won't threaten the MLL. Slow and consistent beats fast and reckless every time.",
      },
      {
        title: "The 3-Strike Day Rule",
        body: "Many successful combine passers follow a strict rule: after 3 losing trades in a day, stop trading. No exceptions. This prevents the spiral of losses that blow through the DLL. Combined with pre-set daily loss targets (stop when you've lost 50% of your DLL), it creates a structured safety net.",
      },
      {
        title: "Trade Only Your A+ Setups",
        body: "In a combine, only take setups you can clearly define and justify. No 'I think it might go' trades. The combine rewards waiting for high-probability setups, even if that means only trading 1-2 times per day. Quality beats quantity in every combine environment.",
      },
    ],
    example: "Target: $3,000 profit over 15 minimum trading days. Daily target: $200. DLL: $1,000. Strategy: trade only the first 2 hours of the session (highest volume), take max 3 trades per day, stop at -$500 (half DLL), never hold through major news. Result: even with 3 losing days, the combine is on track with 12 winning days.",
    questions: [
      {
        question: "Why is a slow, consistent daily target better than trying to hit the profit target quickly?",
        options: [
          "Firms prefer slow combine completions",
          "It creates a statistical cushion, making bad days manageable without threatening the MLL",
          "It's harder to track fast progress",
          "The DLL only applies to fast-growing accounts",
        ],
        correctIndex: 1,
        explanation: "Slow, consistent gains mean even a bad day or two won't push you to the danger zone. It's risk management applied to the combine itself.",
      },
      {
        question: "What is the '3-strike rule' in combine trading?",
        options: [
          "Take 3 trades maximum per week",
          "Stop trading for the day after 3 losing trades",
          "Only take trades with 3:1 R:R or better",
          "Trade 3 different instruments per day",
        ],
        correctIndex: 1,
        explanation: "Stopping after 3 consecutive losses prevents the emotional spiral that destroys DLL. It's a circuit breaker for discipline.",
      },
      {
        question: "What does 'A+ setups only' mean in a combine context?",
        options: [
          "Only trade stocks rated A+ by analysts",
          "Only take trades that meet all your pre-defined criteria — no borderline setups",
          "Only trade with 100% position size on best setups",
          "A+ refers to the profit target percentage",
        ],
        correctIndex: 1,
        explanation: "A+ setups are those where every element of your system aligns — clear level, clear signal, good R:R. These have the highest probability of success in combine conditions.",
      },
    ],
  },
  {
    id: "risk-reward-combine",
    title: "Risk to Reward in Combines",
    description: "Apply risk-to-reward specifically to combine math — what R:R ratio keeps you profitable and passing.",
    duration: "7 min",
    visual: "risk-reward",
    explanation: "In a combine, every trade must be evaluated not just as a trade — but as a risk to your account rules. Your R:R ratio determines how many times you can be wrong and still pass. Understanding combine math changes how you select and size trades permanently.",
    concepts: [
      {
        title: "Combine-Specific R:R Math",
        body: "If your DLL is $1,000 and you risk $100 per trade (10% of DLL), you can be wrong 10 times before you breach the DLL in a single day. With a 1:2 R:R, winning 4 trades and losing 6 still nets +$200 for the day. This math shows why small risk per trade and good R:R is the combine formula.",
      },
      {
        title: "Minimum R:R for Combines",
        body: "Professional combine passers target a minimum 1:1.5 R:R on every trade, with 1:2 or better being preferred. At 1:2, you only need to win 34% of trades to be profitable. This gives you enormous room to be selective and still build toward the profit target across 15-20 days.",
      },
      {
        title: "Never Adjust Your Stop After Entry",
        body: "One of the fastest ways to destroy your R:R in a combine: moving your stop further away when a trade goes against you. This turns a planned $50 loss into a $200 loss and blows through your DLL math. Set the stop at entry, respect it, and let it hit if wrong.",
      },
    ],
    example: "Plan: 15 trading days, $200/day target, $50k account. Each trade: $50 risk, $100 target (1:2 R:R). 3 trades max per day = max $150 risk per day (15% of $1,000 DLL). Even losing all 3 trades leaves 85% of DLL intact. Winning 2/3 = +$150 for the day. This math is what passes combines.",
    questions: [
      {
        question: "At a 1:2 R:R ratio, what is the minimum win rate needed to be profitable?",
        options: ["50%", "40%", "34%", "60%"],
        correctIndex: 2,
        explanation: "At 1:2 R:R: every win earns 2R, every loss costs 1R. Winning 1 in 3 (34%) breaks even. Above 34% is profitable.",
      },
      {
        question: "Why should you never move your stop further away after entering a trade in a combine?",
        options: [
          "Firms track stop movements and penalize them",
          "It destroys your planned R:R, turning small losses into large DLL-breaking losses",
          "Moving stops is illegal in futures trading",
          "It causes slippage",
        ],
        correctIndex: 1,
        explanation: "Moving stops further away invalidates your pre-planned risk and converts a controlled loss into an uncontrolled one — the opposite of disciplined combine trading.",
      },
      {
        question: "If you risk 10% of your DLL per trade with a 1:2 R:R, how many losing trades can you absorb before hitting the DLL?",
        options: ["3 trades", "5 trades", "10 trades", "1 trade"],
        correctIndex: 2,
        explanation: "At 10% DLL risk per trade, 10 consecutive losses = 100% of DLL. But at 1:2 R:R, 4 wins out of 10 still nets +$400 — showing how small risk + good R:R powers combine success.",
      },
    ],
  },
  {
    id: "futures-basics",
    title: "Futures Trading Basics for Combines",
    description: "The foundational mechanics of futures markets that every combine trader must understand before placing a trade.",
    duration: "8 min",
    explanation: "Most prop firm combines trade futures — specifically index futures like ES and MES. Futures have unique mechanics that differ from stocks or forex. Understanding these mechanics prevents costly errors that have nothing to do with market analysis.",
    concepts: [
      {
        title: "Futures Contracts & Expiration",
        body: "Futures contracts expire quarterly (March, June, September, December). In the weeks before expiration, volume transitions to the next contract (called 'rollover'). Always trade the front-month (highest volume) contract. Trading the wrong expiration means poor fills, wider spreads, and difficulty closing positions.",
      },
      {
        title: "Market Sessions and Volume",
        body: "Futures trade nearly 24 hours, but the highest-quality trading occurs during the regular session: 9:30 AM–4:00 PM ET (NYSE open). Pre-market futures (6:00–9:30 AM) often set the day's tone with gap ups/downs. Most combine strategies focus on the first 1-3 hours of the regular session when volume is highest.",
      },
      {
        title: "Margin and Leverage",
        body: "Futures are leveraged instruments. Combine accounts have specific intraday margins (lower) and overnight margins (higher). Never hold positions overnight in a combine unless you've verified the overnight margin rules — some combines will auto-close positions at session end. This has blindsided many traders.",
      },
    ],
    example: "A trader on a combine holds 2 MES contracts overnight during an FOMC meeting expecting a move in their favor. The combine platform auto-closes the position at session end (a rule they didn't read). They wake up to an unexpected realized loss that partially counts toward their MLL. Always read overnight rules.",
    questions: [
      {
        question: "What is futures contract 'rollover' and why does it matter?",
        options: [
          "A rollover is when a losing position becomes profitable",
          "The transition of volume from an expiring contract to the next — always trade the highest volume (front-month) contract",
          "A fee charged when holding overnight",
          "The daily settlement process",
        ],
        correctIndex: 1,
        explanation: "Trading an expired or low-volume contract results in poor fills and wide spreads. Always verify you're in the front-month contract.",
      },
      {
        question: "When is typically the highest-quality trading window for futures combines?",
        options: [
          "Midnight to 3 AM (Asian session)",
          "Pre-market only (6:00–9:30 AM)",
          "First 1-3 hours of the regular session (9:30 AM–12:00 PM ET)",
          "Last 30 minutes of trading (3:30–4:00 PM)",
        ],
        correctIndex: 2,
        explanation: "The regular session open delivers the highest volume, tightest spreads, and cleanest setups — ideal for combine trading where execution quality matters.",
      },
      {
        question: "What risk do some combine platforms have regarding overnight positions?",
        options: [
          "Overnight positions earn no profit",
          "The DLL doubles overnight",
          "Some platforms auto-close positions at session end, creating unexpected losses",
          "Overnight margin is always lower than intraday",
        ],
        correctIndex: 2,
        explanation: "Many combine platforms auto-close positions at session close. Traders unaware of this rule wake up to unexpected closed losses — always verify the overnight rules.",
      },
    ],
  },
  {
    id: "combine-strategies",
    title: "Practical Combine Strategies",
    description: "The most effective proven trading strategies adapted specifically for combine environments.",
    duration: "9 min",
    explanation: "Not every trading strategy works in a combine. The combine's rule structure rewards specific approaches — strategies that are consistent, defined, and repeatable. These are the approaches used by traders who consistently pass evaluations across multiple firms.",
    concepts: [
      {
        title: "Opening Range Breakout (ORB)",
        body: "The first 15 or 30 minutes of the session define the 'opening range.' A break above the high of this range is a long signal; a break below the low is short. Volume should confirm the breakout. This setup is highly consistent, gives clear entry/stop levels, and works in trending markets — common at the futures open.",
      },
      {
        title: "Key Level Bounce",
        body: "Identify major support and resistance levels pre-market. Wait for price to reach the level, form a reversal candle (pin bar or engulfing), and enter with a tight stop. This strategy has defined risk, clear logic, and excellent R:R when the level holds. It's the most commonly used combine-passing strategy.",
      },
      {
        title: "News Fade After Initial Spike",
        body: "On moderate news events (not FOMC), price often spikes aggressively in one direction then fades back to pre-news levels. Experienced combine traders wait 3-5 minutes after the release, then fade the initial move with a tight stop. This requires practice but offers very controlled risk with clear R:R.",
      },
    ],
    example: "Pre-market: ES has resistance at 4,450 from yesterday's high. At 9:35 AM, price pushes to 4,452, forms a bearish pin bar with volume declining. You enter short at 4,449, stop at 4,455 (6 points, $30 on MES), target 4,437 (12 points, $60 on MES). 1:2 R:R, clean level, clear signal — an A+ combine setup.",
    questions: [
      {
        question: "What is an Opening Range Breakout (ORB) strategy?",
        options: [
          "Trading in the opposite direction of the morning gap",
          "Buying or selling a break of the high or low formed in the first 15-30 minutes of session",
          "Only trading at the market open price",
          "Taking a position before the market opens",
        ],
        correctIndex: 1,
        explanation: "The ORB uses the first 15-30 minute range as a reference. A break above the high is bullish; a break below the low is bearish. Volume confirmation is key.",
      },
      {
        question: "For a Key Level Bounce trade, what confirmation should you wait for before entering?",
        options: [
          "Price touching the level exactly once",
          "A reversal candle (pin bar, engulfing) forming at the key level",
          "Three consecutive candles in the reversal direction",
          "RSI reaching the 50 midline",
        ],
        correctIndex: 1,
        explanation: "A reversal candle at the key level shows rejection — the market is responding to the level with real buying or selling pressure.",
      },
      {
        question: "Why is the 'News Fade' strategy higher risk for beginners?",
        options: [
          "News events don't affect futures prices",
          "It requires experience reading news reports quickly",
          "The initial spike can be violent and unpredictable — timing and risk management must be precise",
          "Fading news is not allowed in combines",
        ],
        correctIndex: 2,
        explanation: "News spikes can be violent. Without experience, it's easy to enter too early into an ongoing spike. Beginners should master Key Level Bounce first.",
      },
    ],
  },
  {
    id: "smart-risk-combine",
    title: "Smart Risk Management in Combines",
    description: "The specific risk rules that keep you in the game — applied directly to combine account management.",
    duration: "7 min",
    explanation: "Risk management in a combine isn't just about avoiding losses — it's about surviving long enough to show consistency. The firms are watching your drawdown profile, not just your final P&L. Clean, controlled risk management signals a professional trader even before you hit the profit target.",
    concepts: [
      {
        title: "Daily Risk Budget System",
        body: "Set your daily risk budget as a percentage of your DLL — not a fixed dollar amount. Common approach: risk max 50% of DLL per day. On a $1,000 DLL account, never lose more than $500 in a day. This leaves room for error while protecting your MLL buffer. The other 50% of the DLL acts as your safety cushion.",
      },
      {
        title: "Per-Trade Risk Rule",
        body: "Limit each trade to 5-10% of your daily DLL. On a $1,000 DLL: max $50-$100 per trade. This means you can be wrong 5-10 times before hitting your daily stop. Combine this with a 1:2 R:R and you only need to win 34%+ to be profitable. Small risk per trade is the most consistent combine-passing principle.",
      },
      {
        title: "Scale Down After Losses",
        body: "After each losing trade, reduce your next position size. After a winning trade, maintain or slightly increase. This anti-Martingale approach (opposite of doubling after losses) ensures that your losing streaks are small and your winning streaks compound. It's counterintuitive but statistically superior.",
      },
    ],
    example: "Day starts: DLL = $1,000, daily stop = $500. Trade 1: -$80 (remaining budget: $420). Trade 2: +$160. Trade 3: -$70 (remaining: $350 of daily stop). At this point, reduce from 2 MES to 1 MES for remaining trades. Day ends: +$10 net. Small win — but DLL intact, MLL safe, account in good shape for tomorrow.",
    questions: [
      {
        question: "What is the recommended daily risk budget as a percentage of the DLL?",
        options: ["100% — use the full DLL every day", "50% — stop at half the DLL to preserve a safety cushion", "10% — very conservative approach only", "75% — aggressive but controlled"],
        correctIndex: 1,
        explanation: "Stopping at 50% of DLL means you never get dangerously close to the limit. The other 50% is your buffer against unexpected market behavior.",
      },
      {
        question: "What is the 'scale down after losses' principle?",
        options: [
          "Double your size after a loss to recover faster",
          "Reduce position size after losing trades so losing streaks cost less",
          "Only trade micro contracts after any loss",
          "Stop trading for the week after a losing day",
        ],
        correctIndex: 1,
        explanation: "Scaling down after losses limits the damage of streaks. Your worst trades are your smallest; your best run compounds without the cost of revenge sizing.",
      },
      {
        question: "If your DLL is $1,000 and you risk 10% per trade, how many consecutive losses can you absorb before hitting your 50% daily stop?",
        options: ["3 losses", "5 losses", "10 losses", "2 losses"],
        correctIndex: 1,
        explanation: "10% of $1,000 = $100/trade. 50% daily stop = $500. $500 ÷ $100 = 5 consecutive losses before you hit your daily stop — giving significant room for variance.",
      },
    ],
  },
  {
    id: "common-mistakes",
    title: "Common Mistakes That Fail Combines",
    description: "A comprehensive checklist of the exact mistakes that end combines — with how to avoid every one.",
    duration: "8 min",
    explanation: "This lesson is a direct download of the most common combine failure patterns, distilled from thousands of evaluation attempts. Treat it as a checklist. Before every trading session, review what you WILL NOT do. Prevention beats recovery every time.",
    concepts: [
      {
        title: "Rule Awareness Failures",
        body: "Mistake: not fully reading the firm's rules before starting. Many traders discover mid-combine that overnight holding is banned, or that their DLL counts unrealized losses, or that max contracts are lower than expected. Spend 2 hours reading every rule before your first trade. It's the most valuable prep you can do.",
      },
      {
        title: "Psychological Failures",
        body: "The Big 5 psychological killers: (1) Revenge trading after a loss. (2) Overtrading when bored. (3) FOMO trades on moves already made. (4) Hope trading — holding a loser hoping it reverses. (5) Greed near the profit target — sizing up or adding to avoid waiting another day. Each of these has ended more combines than any market condition.",
      },
      {
        title: "Process Failures",
        body: "Critical process mistakes: trading on high-impact news without reduced size, not having a pre-defined exit plan before entry, trading instruments outside the combine's allowed list, forgetting the minimum trading day requirement, and counting profits before the combine is passed. Trust the process — the target takes care of itself.",
      },
    ],
    example: "Pre-session checklist: (1) Check today's news calendar — any FOMC, CPI, NFP? ✓. (2) Know your DLL and MLL current levels. ✓. (3) Identify 2-3 key levels to watch. ✓. (4) Set your daily stop alert at 50% DLL. ✓. (5) Write down: 'No revenge trading. No FOMO. No moving stops.' This 5-minute checklist has a higher ROI than any indicator.",
    questions: [
      {
        question: "What is 'hope trading' and why does it fail combines?",
        options: [
          "A strategy based on market optimism",
          "Holding a losing position without a stop, hoping it will recover — converts small losses into MLL-threatening losses",
          "Trading based on positive sentiment indicators",
          "A technique used in winning streaks",
        ],
        correctIndex: 1,
        explanation: "Hope trading eliminates your stop loss, allowing losses to grow unchecked. In a combine, this is one of the fastest paths to hitting the MLL.",
      },
      {
        question: "Why is reading the combine rules before the first trade so important?",
        options: [
          "Firms test traders on the rules before allowing access",
          "Rules contain hidden bonus information",
          "Unknown rules have ended countless combines — overnight policies, DLL calculations, and contract limits must be understood before day one",
          "It only matters for the final evaluation day",
        ],
        correctIndex: 2,
        explanation: "Discover mid-combine that overnight holding voids your attempt — that's a real scenario. Rule awareness is free protection against preventable failures.",
      },
      {
        question: "What does 'FOMO trading' look like in a combine environment?",
        options: [
          "Only trading during FOMC announcements",
          "Entering a trade on a move that's already happened, chasing price because you fear missing the run",
          "Trading too few times per day",
          "Following other traders' positions",
        ],
        correctIndex: 1,
        explanation: "FOMO (Fear of Missing Out) trades are entered late, have poor R:R, wider stops needed, and a compressed target — statistically worse outcomes every time.",
      },
    ],
  },
];
