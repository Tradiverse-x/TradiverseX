import { Link } from "wouter";
import { ArrowLeft, CheckCircle2, ArrowRight, Star, Zap, Shield } from "lucide-react";

const GOLD = "#D4A017";
const GOLD_LIGHT = "#F0C040";

interface Firm {
  name: string;
  tagline: string;
  description: string;
  highlights: string[];
  badge: string;
  icon: React.ElementType;
  url: string;
  accentColor: string;
}

const FIRMS: Firm[] = [
  {
    name: "Topstep",
    tagline: "The industry standard for futures combines",
    description: "The most recognized prop firm in futures trading. Topstep has funded thousands of traders with a transparent evaluation process, clear rules, and strong community support. Known for consistent rule enforcement and reliable payouts.",
    highlights: [
      "Industry-leading reputation & track record",
      "Trailing drawdown model (EOD-based)",
      "80% profit split from day one",
      "No minimum trading days requirement",
      "Access to Topstep community & coaching",
    ],
    badge: "Most Popular",
    icon: Star,
    url: "https://www.topstep.com",
    accentColor: GOLD,
  },
  {
    name: "Tradeify",
    tagline: "Simple rules. Fast payouts. No fluff.",
    description: "Tradeify offers one of the cleanest evaluation structures in the industry — static drawdown, no minimum days, and a fast payout process. Ideal for traders who want straightforward rules without complex trailing mechanics.",
    highlights: [
      "Static drawdown — no trailing surprises",
      "No minimum trading day requirement",
      "Fast withdrawal processing",
      "Competitive account sizes from $25K–$150K",
      "Beginner-friendly rule structure",
    ],
    badge: "Simplest Rules",
    icon: Zap,
    url: "https://tradeify.co",
    accentColor: "#60A5FA",
  },
  {
    name: "Take Profit Trader",
    tagline: "Built for traders who take risk seriously",
    description: "Take Profit Trader is known for outstanding customer support, flexible evaluation options, and a fair ruleset. Their EOD daily loss limit reset and responsive team make them a top choice for traders who value support alongside performance.",
    highlights: [
      "DLL resets at end of day (EOD)",
      "Top-rated customer support team",
      "Multiple account sizes & scaling plans",
      "80/20 profit split with fast payouts",
      "One-step and two-step evaluation options",
    ],
    badge: "Best Support",
    icon: Shield,
    url: "https://takeprofittrader.com",
    accentColor: "#34D399",
  },
];

export default function PropFirmsPage() {
  return (
    <div className="min-h-full" style={{ background: "#0a0a0a", borderRadius: "1rem", margin: "-2rem", padding: "2.5rem 2rem" }}>
      {/* Back */}
      <div className="mb-6">
        <Link href="/programs/combine" className="inline-flex items-center gap-2 text-sm font-medium" style={{ color: "#888" }}>
          <ArrowLeft className="w-4 h-4" />
          <span>Pass Your Combine</span>
        </Link>
      </div>

      {/* Header */}
      <div className="max-w-xl mb-8">
        <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full mb-3" style={{ background: "rgba(212,160,23,0.1)", color: GOLD, border: `1px solid rgba(212,160,23,0.2)` }}>
          You're ready
        </div>
        <h1 className="text-2xl font-extrabold text-white leading-tight mb-2">Choose Your Prop Firm</h1>
        <p className="text-neutral-400 text-sm leading-relaxed">
          You've completed the full Pass Your Combine curriculum. Pick the firm that fits your style and start your evaluation.
        </p>
      </div>

      {/* Firm cards */}
      <div className="max-w-xl space-y-5">
        {FIRMS.map(firm => {
          const Icon = firm.icon;
          return (
            <div
              key={firm.name}
              className="relative rounded-3xl overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #111 0%, #181818 100%)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${firm.accentColor}, transparent)` }} />

              <div className="p-6">
                {/* Badge + icon row */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ background: `rgba(${firm.accentColor === GOLD ? "212,160,23" : firm.accentColor === "#60A5FA" ? "96,165,250" : "52,211,153"},0.1)`, border: `1px solid rgba(${firm.accentColor === GOLD ? "212,160,23" : firm.accentColor === "#60A5FA" ? "96,165,250" : "52,211,153"},0.2)` }}>
                      <Icon className="w-5 h-5" style={{ color: firm.accentColor }} />
                    </div>
                    <div>
                      <h2 className="text-[17px] font-extrabold text-white leading-tight">{firm.name}</h2>
                      <p className="text-[11px] text-neutral-500">{firm.tagline}</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-full flex-shrink-0 mt-0.5" style={{ background: `rgba(${firm.accentColor === GOLD ? "212,160,23" : firm.accentColor === "#60A5FA" ? "96,165,250" : "52,211,153"},0.1)`, color: firm.accentColor, border: `1px solid rgba(${firm.accentColor === GOLD ? "212,160,23" : firm.accentColor === "#60A5FA" ? "96,165,250" : "52,211,153"},0.2)` }}>
                    {firm.badge}
                  </span>
                </div>

                {/* Description */}
                <p className="text-[13px] text-neutral-400 leading-relaxed mb-4">{firm.description}</p>

                {/* Highlights */}
                <div className="space-y-2 mb-5">
                  {firm.highlights.map(h => (
                    <div key={h} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: firm.accentColor }} />
                      <span className="text-[12px] text-neutral-400">{h}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href={firm.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full font-bold text-[13px] rounded-2xl py-3.5 transition-all hover:opacity-90"
                  style={{
                    background: firm.name === "Topstep"
                      ? `linear-gradient(135deg, ${GOLD} 0%, ${GOLD_LIGHT} 100%)`
                      : `rgba(${firm.accentColor === "#60A5FA" ? "96,165,250" : "52,211,153"},0.12)`,
                    color: firm.name === "Topstep" ? "#0a0a0a" : firm.accentColor,
                    border: firm.name === "Topstep" ? "none" : `1px solid rgba(${firm.accentColor === "#60A5FA" ? "96,165,250" : "52,211,153"},0.25)`,
                  }}
                >
                  Start Combine at {firm.name}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer note */}
      <p className="max-w-xl text-center text-[11px] text-neutral-700 mt-8">
        Tradiverse.X is not affiliated with any of the above firms. Links open external websites. Always read each firm's full rules before purchasing an evaluation.
      </p>
    </div>
  );
}
