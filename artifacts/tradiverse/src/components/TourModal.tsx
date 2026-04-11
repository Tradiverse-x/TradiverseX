import { useState, useEffect } from "react";
import { X, ChevronLeft } from "lucide-react";

const TOUR_DONE_KEY = "tradiverse_tour_done";
const GOLD = "#C4912A";
const PAD = 7;
const TOOLTIP_W = 272;
const TOOLTIP_H_EST = 200;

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
    desc: "Every session starts here. Pick up your learning path, complete your daily mission, and track your progress.",
  },
  {
    target: "tour-lessons",
    title: "Lessons",
    desc: "18 structured trading lessons from chart basics to advanced strategy. Start free with 2 lessons or unlock the full library with Premium.",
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
    target: "tour-protools",
    title: "Pro Tools",
    desc: "Trading Calendar, Analytics Dashboard, and Pass Your Combine. Visualize your P&L, track performance metrics, and work through combine prep. One-time unlock.",
  },
  {
    target: "tour-mission",
    title: "Today's Mission",
    desc: "Three daily tasks: complete a lesson, set your trading focus, and write your end-of-day reflection. Finish all three and the day is done.",
  },
  {
    target: "tour-streak",
    title: "Your Streak",
    desc: "Premium members build a daily streak by completing lessons. The longer the streak, the stronger the habit. Consistency is your biggest edge.",
  },
  {
    target: "tour-quickactions",
    title: "Quick Actions",
    desc: "Jump straight to any part of the app — log a trade, review yesterday, or open your journal. One tap from Today.",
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

  const isMobile = vw < 768;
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
    const t = setTimeout(measure, 80);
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

  // On mobile, if target isn't visible, show a bottom-anchored card (no spotlight)
  const hasTarget = rect !== null;
  const showSpotlight = hasTarget && (!isMobile || hasTarget);

  // Spotlight bounds
  const sx = rect ? rect.left - PAD : vw / 2 - 80;
  const sy = rect ? rect.top - PAD : vh / 2 - 20;
  const sw = rect ? rect.width + PAD * 2 : 160;
  const sh = rect ? rect.height + PAD * 2 : 40;

  // Tooltip width — shrinks on small screens
  const tooltipW = Math.min(TOOLTIP_W, vw - 24);

  // Tooltip position
  let tx: number;
  let ty: number;

  if (isMobile && !hasTarget) {
    // Mobile with no visible target: center horizontally, anchor near bottom
    tx = (vw - tooltipW) / 2;
    ty = vh - TOOLTIP_H_EST - 80; // above the browser chrome
  } else if (!hasTarget) {
    // Desktop fallback: center in viewport
    tx = (vw - tooltipW) / 2;
    ty = (vh - TOOLTIP_H_EST) / 2;
  } else {
    // Has a visible target element — position relative to it
    const isWideElement = sw > vw * 0.4;
    const gapX = 14;
    const gapY = 10;

    if (isWideElement || isMobile) {
      // Wide or mobile: place below, then above if no room
      tx = sx + sw / 2 - tooltipW / 2;
      tx = Math.max(12, Math.min(tx, vw - tooltipW - 12));
      const belowY = sy + sh + gapY;
      const aboveY = sy - TOOLTIP_H_EST - gapY;
      ty = belowY + TOOLTIP_H_EST < vh - 12 ? belowY : aboveY;
    } else {
      // Sidebar: prefer right, flip left if no room
      tx = sx + sw + gapX;
      if (tx + tooltipW > vw - 12) tx = sx - tooltipW - gapX;
      tx = Math.max(12, tx);
      ty = sy + sh / 2 - TOOLTIP_H_EST / 2;
      ty = Math.max(12, Math.min(ty, vh - TOOLTIP_H_EST - 12));
    }
  }

  return (
    <>
      <style>{`
        @keyframes tourPulse {
          0%, 100% { box-shadow: 0 0 0 2px ${GOLD}; }
          50%       { box-shadow: 0 0 0 3.5px ${GOLD}, 0 0 14px rgba(196,145,42,0.35); }
        }
        @keyframes tourFadeIn {
          from { opacity: 0; transform: translateY(6px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>

      {/* Overlay — full dim when no target, spotlight cutout when there is one */}
      {showSpotlight ? (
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
      ) : (
        <div
          style={{ position: "fixed", inset: 0, zIndex: 50, background: "rgba(0,0,0,0.55)", cursor: "default" }}
          onClick={handleClose}
        />
      )}

      {/* Gold pulse ring around highlighted element (only when target visible) */}
      {showSpotlight && (
        <div
          style={{
            position: "fixed",
            left: sx, top: sy,
            width: sw, height: sh,
            borderRadius: 7,
            zIndex: 51,
            pointerEvents: "none",
            animation: "tourPulse 1.8s ease-in-out infinite",
          }}
        />
      )}

      {/* Tooltip card */}
      <div
        key={step}
        onClick={e => e.stopPropagation()}
        style={{
          position: "fixed",
          left: tx,
          top: ty,
          width: tooltipW,
          zIndex: 52,
          animation: "tourFadeIn 0.2s ease-out forwards",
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
