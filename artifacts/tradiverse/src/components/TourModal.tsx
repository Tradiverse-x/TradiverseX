import { useState, useEffect } from "react";
import { X, ChevronLeft } from "lucide-react";

const TOUR_DONE_KEY = "tradiverse_tour_done";
const GOLD = "#C4912A";
const PAD = 7;
const TOOLTIP_W = 272;
const TOOLTIP_H_EST = 195;

export function markTourDone() {
  localStorage.setItem(TOUR_DONE_KEY, "1");
}
export function shouldShowTour(): boolean {
  return !localStorage.getItem(TOUR_DONE_KEY);
}

const STEPS = [
  {
    target: "tour-today",
    title: "Today — Your Daily Hub",
    desc: "Every session starts here. Check your streak, pick up your learning path, complete your daily mission, and see your progress.",
  },
  {
    target: "tour-quickactions",
    title: "Quick Actions",
    desc: "Jump straight to any part of the app — start your next lesson, look up a term in the Glossary, take a quiz, or browse Programs. One tap from Today.",
  },
  {
    target: "tour-lessons",
    title: "Lessons",
    desc: "12 structured trading lessons from chart basics to advanced strategy. Start free with 2 lessons or unlock the full library with Premium.",
  },
  {
    target: "tour-glossary",
    title: "Glossary",
    desc: "Every trading term explained simply. Free for all users — bookmark it, you'll come back to it often.",
  },
  {
    target: "tour-quizzes",
    title: "Quizzes",
    desc: "Reinforce each lesson with targeted quizzes. Track your score and spot exactly where your knowledge gaps are.",
  },
  {
    target: "tour-programs",
    title: "Programs",
    desc: "Structured beginner-to-advanced learning paths and the Prop Firm Combine program. Follow the steps, don't guess.",
  },
  {
    target: "tour-protools",
    title: "Pro Tools",
    desc: "Trading Journal, Calendar, and Analytics Dashboard. Log every trade, track your patterns, and review performance data. One-time unlock.",
  },
];

function findVisibleElement(dataTour: string): Element | null {
  const els = document.querySelectorAll(`[data-tour="${dataTour}"]`);
  for (const el of els) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0) return el;
  }
  return null;
}

interface TourModalProps {
  onClose: () => void;
}

export default function TourModal({ onClose }: TourModalProps) {
  const [step, setStep] = useState(0);
  const [rect, setRect] = useState<DOMRect | null>(null);
  const [vw, setVw] = useState(window.innerWidth);
  const [vh, setVh] = useState(window.innerHeight);

  const isLast = step === STEPS.length - 1;

  function handleClose() {
    markTourDone();
    onClose();
  }

  function handleNext() {
    if (isLast) handleClose();
    else setStep(s => s + 1);
  }

  // Re-measure target element on step change
  useEffect(() => {
    const measure = () => {
      const el = findVisibleElement(STEPS[step].target);
      setRect(el ? el.getBoundingClientRect() : null);
    };
    measure();
    // slight delay to let layout settle
    const t = setTimeout(measure, 60);
    return () => clearTimeout(t);
  }, [step, vw, vh]);

  // Track viewport size
  useEffect(() => {
    const handler = () => { setVw(window.innerWidth); setVh(window.innerHeight); };
    window.addEventListener("resize", handler);
    return () => window.removeEventListener("resize", handler);
  }, []);

  // Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") handleClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  // Spotlight rect
  const sx = rect ? rect.left - PAD : vw / 2 - 80;
  const sy = rect ? rect.top - PAD : vh / 2 - 20;
  const sw = rect ? rect.width + PAD * 2 : 160;
  const sh = rect ? rect.height + PAD * 2 : 40;

  // For wide elements (main content cards), position below; for narrow elements (sidebar), position right/left
  const isWideElement = sw > vw * 0.4;
  const gapX = 14;
  const gapY = 10;
  let tx: number;
  let ty: number;

  if (isWideElement) {
    // Place tooltip below the element, centered on it
    tx = sx + sw / 2 - TOOLTIP_W / 2;
    tx = Math.max(12, Math.min(tx, vw - TOOLTIP_W - 12));
    const belowY = sy + sh + gapY;
    const aboveY = sy - TOOLTIP_H_EST - gapY;
    ty = belowY + TOOLTIP_H_EST < vh - 12 ? belowY : aboveY;
  } else {
    // Sidebar: prefer right of spotlight, else left
    tx = sx + sw + gapX;
    const flippedLeft = tx + TOOLTIP_W > vw - 12;
    if (flippedLeft) tx = sx - TOOLTIP_W - gapX;
    ty = sy + sh / 2 - TOOLTIP_H_EST / 2;
    ty = Math.max(12, Math.min(ty, vh - TOOLTIP_H_EST - 12));
  }

  return (
    <>
      <style>{`
        @keyframes tourPulse {
          0%, 100% { box-shadow: 0 0 0 2px ${GOLD}; }
          50%       { box-shadow: 0 0 0 3.5px ${GOLD}, 0 0 14px rgba(196,145,42,0.35); }
        }
        @keyframes tourFadeIn {
          from { opacity: 0; transform: scale(0.97); }
          to   { opacity: 1; transform: scale(1); }
        }
      `}</style>

      {/* SVG spotlight overlay — clicking it closes tour */}
      <svg
        style={{ position: "fixed", inset: 0, width: vw, height: vh, zIndex: 50, cursor: "default" }}
        onClick={handleClose}
      >
        <defs>
          <mask id="tour-mask">
            <rect width={vw} height={vh} fill="white" />
            <rect x={sx} y={sy} width={sw} height={sh} rx={7} fill="black" />
          </mask>
        </defs>
        <rect width={vw} height={vh} fill="rgba(0,0,0,0.58)" mask="url(#tour-mask)" />
      </svg>

      {/* Gold pulse ring around highlighted element */}
      <div
        style={{
          position: "fixed",
          left: sx,
          top: sy,
          width: sw,
          height: sh,
          borderRadius: 7,
          zIndex: 51,
          pointerEvents: "none",
          animation: "tourPulse 1.8s ease-in-out infinite",
        }}
      />

      {/* Tooltip card — key={step} forces remount so animation replays */}
      <div
        key={step}
        onClick={e => e.stopPropagation()}
        style={{
          position: "fixed",
          left: tx,
          top: ty,
          width: TOOLTIP_W,
          zIndex: 52,
          animation: `tourFadeIn 0.18s ease-out forwards`,
          boxShadow: "0 20px 60px rgba(0,0,0,0.22), 0 4px 16px rgba(0,0,0,0.10)",
        }}
        className="bg-white rounded-2xl overflow-hidden"
      >
        {/* Gold top bar */}
        <div className="h-[3px]" style={{ background: `linear-gradient(90deg, ${GOLD}, #e8b84b)` }} />

        <div className="px-5 pt-4 pb-5">
          {/* Step dots + close */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1">
              {STEPS.map((_, i) => (
                <div
                  key={i}
                  className="rounded-full transition-all duration-200"
                  style={{
                    width: i === step ? 16 : 5,
                    height: 5,
                    background: i === step ? GOLD : i < step ? "#d4d4d4" : "#e5e7eb",
                  }}
                />
              ))}
            </div>
            <button
              onClick={handleClose}
              className="w-6 h-6 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
            >
              <X className="w-3 h-3 text-neutral-400" />
            </button>
          </div>

          {/* Title */}
          <p className="text-[15px] font-black text-neutral-900 leading-tight mb-1.5">
            {STEPS[step].title}
          </p>

          {/* Description */}
          <p className="text-[12px] text-neutral-500 leading-relaxed mb-4">
            {STEPS[step].desc}
          </p>

          {/* Navigation */}
          <div className="flex items-center gap-2">
            {step > 0 ? (
              <button
                onClick={() => setStep(s => s - 1)}
                className="w-8 h-8 rounded-lg border border-neutral-200 flex items-center justify-center hover:bg-neutral-50 transition-colors flex-shrink-0"
              >
                <ChevronLeft className="w-3.5 h-3.5 text-neutral-500" />
              </button>
            ) : (
              <button
                onClick={handleClose}
                className="text-[11px] text-neutral-400 hover:text-neutral-600 transition-colors font-medium flex-shrink-0 whitespace-nowrap"
              >
                Skip tour
              </button>
            )}

            <button
              onClick={handleNext}
              className="flex-1 py-2.5 rounded-xl text-[13px] font-bold text-neutral-900 transition-all hover:opacity-90 active:scale-[0.97]"
              style={{
                background: `linear-gradient(135deg, #e8b84b 0%, ${GOLD} 100%)`,
                boxShadow: "0 2px 0 #7a5210",
              }}
            >
              {isLast ? "Let's go!" : "Next →"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
