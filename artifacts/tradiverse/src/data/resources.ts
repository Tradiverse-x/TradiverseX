export type ResourceType = "Video" | "Blog" | "Podcast" | "PDF";

export interface Resource {
  id: string;
  type: ResourceType;
  title: string;
  description: string;
  topic: string;
  duration?: string;
  author?: string;
}

export const resources: Resource[] = [
  {
    id: "supply-demand-video",
    type: "Video",
    title: "Understanding Supply and Demand",
    description: "A comprehensive walkthrough of how supply and demand zones form in real markets, with live chart examples across forex, indices, and commodities.",
    topic: "Supply & Demand",
    duration: "24 min",
    author: "Tradiverse Academy",
  },
  {
    id: "market-trends-podcast",
    type: "Podcast",
    title: "Analyzing Market Trends",
    description: "Two professional traders break down how they read market structure, identify macro trends, and position themselves accordingly across multiple timeframes.",
    topic: "Trend Analysis",
    duration: "42 min",
    author: "The Trading Desk",
  },
  {
    id: "support-resistance-blog",
    type: "Blog",
    title: "Support and Resistance Strategies",
    description: "A deep-dive into advanced support and resistance techniques including multi-timeframe confluence, zone invalidation rules, and precision entry methods.",
    topic: "Technical Analysis",
    author: "Tradiverse Academy",
  },
  {
    id: "risk-management-pdf",
    type: "PDF",
    title: "Beginner Risk Management Guide",
    description: "The definitive starter guide covering position sizing formulas, the 1-2% rule, stop loss placement strategy, and building your first trading plan.",
    topic: "Risk Management",
    author: "Tradiverse Academy",
  },
  {
    id: "psychology-video",
    type: "Video",
    title: "Mastering Trading Psychology",
    description: "Explores the mental habits of consistently profitable traders — how they handle losses, manage fear and greed, and maintain discipline during drawdowns.",
    topic: "Psychology",
    duration: "31 min",
    author: "Tradiverse Academy",
  },
  {
    id: "candlesticks-blog",
    type: "Blog",
    title: "The Complete Candlestick Guide",
    description: "From basic anatomy to advanced multi-candlestick patterns — this guide covers every major formation you need to know with real chart examples.",
    topic: "Chart Analysis",
    author: "Tradiverse Academy",
  },
  {
    id: "moving-averages-podcast",
    type: "Podcast",
    title: "Moving Averages Deep Dive",
    description: "Everything you need to know about EMAs and SMAs — how to use them for trend confirmation, dynamic support/resistance, and powerful crossover signals.",
    topic: "Indicators",
    duration: "28 min",
    author: "The Trading Desk",
  },
  {
    id: "market-structure-pdf",
    type: "PDF",
    title: "Market Structure Playbook",
    description: "A structured reference guide to identifying uptrends, downtrends, breaks of structure, and change of character in any market and timeframe.",
    topic: "Market Structure",
    author: "Tradiverse Academy",
  },
  {
    id: "forex-basics-video",
    type: "Video",
    title: "Forex Fundamentals for Beginners",
    description: "Everything you need to start understanding the foreign exchange market — currency pairs, pips, lots, leverage, and how the global market operates.",
    topic: "Forex",
    duration: "18 min",
    author: "Tradiverse Academy",
  },
  {
    id: "position-sizing-pdf",
    type: "PDF",
    title: "Position Sizing Calculator Guide",
    description: "Step-by-step formulas and worked examples for calculating precise position sizes across forex, stocks, and futures based on your risk tolerance.",
    topic: "Risk Management",
    author: "Tradiverse Academy",
  },
];
