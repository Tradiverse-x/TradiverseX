import { useState } from "react";
import { X, BookOpen, Layers, HelpCircle, Zap, BarChart2, Calendar, BookMarked, ChevronRight, ChevronLeft } from "lucide-react";

const TOUR_DONE_KEY = "tradiverse_tour_done";

export function markTourDone() {
  localStorage.setItem(TOUR_DONE_KEY, "1");
}

export function shouldShowTour(): boolean {
  return !localStorage.getItem(TOUR_DONE_KEY);
}

const GOLD = "#C4912A";

const STEPS = [
  {
    icon: <span className="text-4xl">👋</span>,
    title: "Welcome to Tradiverse.X",
    desc: "Your structured trading education platform. We'll give you a quick tour of everything you have access to — it only takes 30 seconds.",
    tag: null,
  },
  {
    icon: <Layers className="w-10 h-10" style={{ color: GOLD }} />,
    title: "Today — Your Daily Hub",
    desc: "Every day starts here. Check your streak, pick up where you left off on lessons, complete your daily mission, and track your progress.",
    tag: "Home Base",
  },
  {
    icon: <BookOpen className="w-10 h-10" style={{ color: GOLD }} />,
    title: "Lessons",
    desc: "12 structured trading lessons — from reading charts to managing risk. Start free with 3 lessons, then unlock the full library with Premium.",
    tag: "12 Lessons",
  },
  {
    icon: <BookMarked className="w-10 h-10" style={{ color: GOLD }} />,
    title: "Glossary",
    desc: "Every trading term explained clearly. No jargon, no confusion. Find any concept instantly — available to all users.",
    tag: "Free",
  },
  {
    icon: <HelpCircle className="w-10 h-10" style={{ color: GOLD }} />,
    title: "Quizzes",
    desc: "Reinforce what you've learned with quizzes tied to each lesson. Track your score and spot gaps in your knowledge.",
    tag: "Premium",
  },
  {
    icon: <Zap className="w-10 h-10" style={{ color: GOLD }} />,
    title: "Beginner Path",
    desc: "A guided, step-by-step learning sequence. Follow it in order and build a real foundation — no guessing what to study next.",
    tag: "Premium",
  },
  {
    icon: <BarChart2 className="w-10 h-10" style={{ color: GOLD }} />,
    title: "Pro Tools",
    desc: "One-time unlock ($39.99) gives you the Trading Journal, Trading Calendar, Analytics Dashboard, and the Prop Firm Combine Program.",
    tag: "Pro Add-on",
    tagColor: "#7c3aed",
  },
  {
    icon: <Calendar className="w-10 h-10" style={{ color: GOLD }} />,
    title: "You're all set!",
    desc: "Start by completing your first lesson or checking off today's daily mission. Every great trader started exactly where you are right now.",
    tag: null,
  },
];

interface TourModalProps {
  onClose: () => void;
}

export default function TourModal({ onClose }: TourModalProps) {
  const [step, setStep] = useState(0);
  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  function handleClose() {
    markTourDone();
    onClose();
  }

  function handleNext() {
    if (isLast) {
      handleClose();
    } else {
      setStep(s => s + 1);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)" }}>
      <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Gold top bar */}
        <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${GOLD}, #e8b84b)` }} />

        {/* Skip button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4 text-neutral-500" />
        </button>

        {/* Content */}
        <div className="px-8 pt-8 pb-6 flex flex-col items-center text-center">

          {/* Step indicator */}
          <div className="flex items-center gap-1.5 mb-6">
            {STEPS.map((_, i) => (
              <div
                key={i}
                className="h-1 rounded-full transition-all duration-300"
                style={{
                  width: i === step ? "20px" : "6px",
                  background: i === step ? GOLD : i < step ? "#e8b84b" : "#e5e7eb",
                }}
              />
            ))}
          </div>

          {/* Icon */}
          <div className="mb-5 w-20 h-20 rounded-2xl flex items-center justify-center" style={{ background: "rgba(196,145,42,0.08)" }}>
            {current.icon}
          </div>

          {/* Tag */}
          {current.tag && (
            <div
              className="text-[10px] font-bold px-2.5 py-1 rounded-full mb-3 uppercase tracking-wider"
              style={{
                background: current.tagColor ? "rgba(124,58,237,0.1)" : "rgba(196,145,42,0.1)",
                color: current.tagColor ?? GOLD,
              }}
            >
              {current.tag}
            </div>
          )}

          {/* Title */}
          <h2 className="text-[22px] font-black text-neutral-900 leading-tight mb-3">
            {current.title}
          </h2>

          {/* Description */}
          <p className="text-[14px] text-neutral-500 leading-relaxed">
            {current.desc}
          </p>
        </div>

        {/* Footer */}
        <div className="px-8 pb-8 flex items-center gap-3">
          {/* Back */}
          {step > 0 ? (
            <button
              onClick={() => setStep(s => s - 1)}
              className="w-10 h-10 rounded-xl border border-neutral-200 flex items-center justify-center hover:bg-neutral-50 transition-colors flex-shrink-0"
            >
              <ChevronLeft className="w-4 h-4 text-neutral-600" />
            </button>
          ) : (
            <button
              onClick={handleClose}
              className="text-[13px] text-neutral-400 hover:text-neutral-600 transition-colors font-medium flex-shrink-0"
            >
              Skip Tour
            </button>
          )}

          {/* Next / Finish */}
          <button
            onClick={handleNext}
            className="flex-1 py-3.5 rounded-xl text-[14px] font-bold text-neutral-900 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98]"
            style={{
              background: `linear-gradient(135deg, #e8b84b 0%, ${GOLD} 45%, #a3731a 100%)`,
              boxShadow: `0 3px 0 #7a5210, 0 5px 16px rgba(196,145,42,0.3)`,
            }}
          >
            {isLast ? "Let's Go!" : "Next"}
            {!isLast && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
