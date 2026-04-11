import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  q: string;
  a: string;
}

interface FAQSection {
  title: string;
  items: FAQItem[];
}

const FAQ_SECTIONS: FAQSection[] = [
  {
    title: "General",
    items: [
      {
        q: "What is Tradiverse.X?",
        a: "Tradiverse.X is a futures trading education platform. We offer structured lessons, quizzes, a glossary, and professional tools (trading journal, calendar, analytics) to help you go from beginner to confident futures trader.",
      },
      {
        q: "Is Tradiverse.X financial advice?",
        a: "No. Everything on Tradiverse.X is strictly educational. We do not provide personalised financial or investment advice, specific trade recommendations, or entry/exit signals. Always consult a licensed financial advisor before making investment decisions.",
      },
      {
        q: "What markets does Tradiverse.X focus on?",
        a: "We focus primarily on futures trading — specifically CME instruments like MES, ES, NQ, and MNQ. Our lessons, journal, and combine program are all built around futures markets.",
      },
    ],
  },
  {
    title: "Plans & Pricing",
    items: [
      {
        q: "What's free on Tradiverse.X?",
        a: "Free accounts get access to 2 beginner lessons (Basic Chart Analysis and RSI Indicator), 2 matching quizzes, and the AI assistant. You can explore the platform before committing to a subscription.",
      },
      {
        q: "What does Premium include?",
        a: "Premium ($29.99/month) unlocks all 18 lessons across Beginner, Intermediate, and Advanced levels, all 18 quizzes matched to each lesson, the full glossary of trading terms, the structured Beginner Path, and the Trading Journal — so you can log and review every trade.",
      },
      {
        q: "What does Pro Tools include?",
        a: "Pro Tools ($49.99 one-time) unlocks the Trading Calendar, Analytics Dashboard, and the Pass Your Combine program. It's a one-time purchase — pay once, use forever. The Trading Journal is included in Premium.",
      },
      {
        q: "Can I get both Premium and Pro Tools?",
        a: "Yes. You can purchase them separately or as a bundle. When bundled together, Pro Tools is discounted to $39.99 (instead of $49.99). Visit the Upgrade page to see current pricing.",
      },
      {
        q: "Can I cancel my Premium subscription?",
        a: "Yes. Premium is billed monthly and you can cancel at any time. After cancellation, your Premium access continues until the end of the current billing period. Pro Tools is a one-time purchase and does not require cancellation.",
      },
    ],
  },
  {
    title: "Lessons & Quizzes",
    items: [
      {
        q: "How many lessons are there?",
        a: "There are 18 lessons in total — covering Beginner, Intermediate, and Advanced topics. The structured Beginner Path guides you through them in the recommended order.",
      },
      {
        q: "How many quizzes are there?",
        a: "There are 18 quizzes — one matched to every lesson. Each quiz tests your knowledge of that lesson's content with questions distinct from the in-lesson practice questions.",
      },
      {
        q: "What does the Beginner Path cover?",
        a: "The Beginner Path takes you step by step through candlestick reading, support and resistance, volume, market structure, trading psychology, risk management, moving averages, MACD, Bollinger Bands, Fibonacci, price action, Smart Money Concepts, order blocks, liquidity zones, and more.",
      },
    ],
  },
  {
    title: "Pro Tools",
    items: [
      {
        q: "What are the Trading Journal session hours?",
        a: "The journal follows CME futures market hours — sessions run from 6:00 PM to 5:00 PM the following day (Mon–Fri), with a daily maintenance break from 5:00 PM to 6:00 PM. The market is closed Saturday and Sunday before 6:00 PM.",
      },
      {
        q: "Where is my journal data stored?",
        a: "Your journal trades are stored securely on our servers, so they're available across all your devices whenever you log in.",
      },
      {
        q: "What is the Pass Your Combine program?",
        a: "Pass Your Combine is a 12-step course built specifically to help you pass prop firm evaluations. It covers daily loss limits, max loss limits, trailing drawdowns, contract sizing, and the mental discipline needed to pass consistently.",
      },
      {
        q: "Which prop firms does the Combine program cover?",
        a: "The program focuses on the rules and structure used by the leading futures prop firms — Topstep, Tradeify, and Take Profit Trader. The strategies and rules apply broadly across most reputable prop firms.",
      },
    ],
  },
  {
    title: "Account & Billing",
    items: [
      {
        q: "How do I reset my password?",
        a: "Click 'Forgot password' on the login page. We'll send you a password reset link to your email address. The link expires in 1 hour.",
      },
      {
        q: "Can I use Tradiverse.X on multiple devices?",
        a: "Yes. Your account, progress, and journal data are synced to the server, so you can log in on any device and pick up where you left off.",
      },
      {
        q: "How do I contact support?",
        a: "Email us at support@tradiversehq.com. We typically respond within 24–48 hours. For quick platform questions, the AI assistant (bottom-right of the app) can help instantly.",
      },
      {
        q: "Do you offer refunds?",
        a: "Please review our Refund Policy for full details. Generally, we handle refund requests on a case-by-case basis. Email support@tradiversehq.com if you have a billing concern.",
      },
    ],
  },
];

function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="border border-neutral-200 rounded-xl overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-neutral-50 transition-colors"
          >
            <span className="text-sm font-semibold text-neutral-800 leading-snug">{item.q}</span>
            {open === i
              ? <ChevronUp className="w-4 h-4 text-neutral-400 flex-shrink-0" />
              : <ChevronDown className="w-4 h-4 text-neutral-400 flex-shrink-0" />}
          </button>
          {open === i && (
            <div className="px-4 pb-4 text-[13px] text-neutral-600 leading-relaxed border-t border-neutral-100 pt-3">
              {item.a}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Help</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Frequently Asked Questions</h1>
      <p className="text-neutral-400 text-sm mb-8">
        Can't find what you're looking for?{" "}
        <a href="mailto:support@tradiversehq.com" className="font-medium text-neutral-700 hover:text-neutral-900 transition-colors hover:underline">
          Email us
        </a>
        {" "}and we'll help.
      </p>

      <div className="space-y-8">
        {FAQ_SECTIONS.map(section => (
          <section key={section.title}>
            <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">{section.title}</h2>
            <FAQAccordion items={section.items} />
          </section>
        ))}
      </div>

      <div className="mt-10 bg-neutral-900 rounded-2xl p-6 text-white">
        <p className="font-bold text-sm mb-1">Still have a question?</p>
        <p className="text-neutral-400 text-xs mb-4">Our support team is happy to help with anything not covered above.</p>
        <a
          href="mailto:support@tradiversehq.com"
          className="inline-flex items-center gap-2 bg-white text-neutral-900 font-bold text-xs rounded-xl px-4 py-2 hover:bg-neutral-100 transition-colors"
        >
          Email Support
        </a>
      </div>
    </div>
  );
}
