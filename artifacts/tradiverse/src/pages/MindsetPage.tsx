import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { useLocation } from "wouter";
import { ArrowLeft, Volume2, VolumeX, Wind, Mic, MicOff } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Room definitions ──────────────────────────────────────────────────────────

const ROOMS = {
  zone: {
    id: "zone",
    name: "The Zone",
    subtitle: "Pre-Trade Focus Room",
    description: "Enter before you trade. Clear your mind, sharpen your focus, and commit to your plan.",
    accent: "#3B82F6",
    accentDim: "rgba(59,130,246,0.12)",
    breathLabel: "Box Breathing",
    breathDesc: "Used by Navy SEALs and elite performers to achieve peak focus under pressure.",
    breathCycle: [
      { phase: "Inhale", duration: 4 },
      { phase: "Hold", duration: 4 },
      { phase: "Exhale", duration: 4 },
      { phase: "Hold", duration: 4 },
    ],
    quotes: [
      "Wait for your setup. Patience is the edge.",
      "Your job is not to predict. Your job is to react.",
      "Protect the account first. Profits follow discipline.",
      "One trade does not define you. Your process does.",
      "If it's not a clear setup, it's a no. Move on.",
      "Trade the plan. No improvisation today.",
      "Risk is defined. Execute and detach from the outcome.",
      "You do not control the market. You control your response.",
    ],
    soundLabel: "Brown Noise",
  },
  recovery: {
    id: "recovery",
    name: "Recovery Room",
    subtitle: "Post-Loss Reset",
    description: "Come here after a tough session. No blame, no replay. Just breathe and reset.",
    accent: "#F59E0B",
    accentDim: "rgba(245,158,11,0.12)",
    breathLabel: "4-7-8 Breathing",
    breathDesc: "A calming technique that activates your parasympathetic nervous system to reduce stress.",
    breathCycle: [
      { phase: "Inhale", duration: 4 },
      { phase: "Hold", duration: 7 },
      { phase: "Exhale", duration: 8 },
    ],
    quotes: [
      "Every trader loses. The ones who last learn from it.",
      "A blown account is not the end. It is tuition.",
      "Close the charts. Come back tomorrow with fresh eyes.",
      "Your worth is not measured in P&L.",
      "The market will be there tomorrow. You need to be ready.",
      "This was one session. Not your whole story.",
      "Rest is part of the process. Give yourself permission.",
      "Losing is data. What does it tell you?",
    ],
    soundLabel: "Singing Bowls",
  },
} as const;

type RoomId = keyof typeof ROOMS;

// ─── Audio engine ──────────────────────────────────────────────────────────────

function createBrownNoise(ctx: AudioContext): AudioNode {
  // 10-second buffer — long enough to sound seamless, restarts on end
  const bufferSize = 10 * ctx.sampleRate;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    data[i] = (lastOut + 0.02 * white) / 1.02;
    lastOut = data[i];
    data[i] *= 3.5;
  }
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 400;

  // Restart pattern — AudioBufferSourceNode can only play once, so recreate on each end
  function startSource() {
    if (ctx.state === "closed") return;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(filter);
    source.start();
    source.onended = () => startSource();
  }

  startSource();
  return filter;
}

function createYogaAmbience(ctx: AudioContext): AudioNode {
  const output = ctx.createGain();
  output.gain.value = 1;

  // Multi-tap reverb for deep, spacious room sound
  const reverbOut = ctx.createGain();
  reverbOut.gain.value = 0.38;
  reverbOut.connect(output);
  [0.11, 0.23, 0.37, 0.53, 0.71].forEach(t => {
    const d = ctx.createDelay(1);
    d.delayTime.value = t;
    const dg = ctx.createGain();
    dg.gain.value = 0.13;
    output.connect(d);
    d.connect(dg);
    dg.connect(reverbOut);
  });

  // Slow breathing drone pad — sustained root + fifth
  const droneBase = 65.41; // C2
  [1, 1.5, 2, 3].forEach((ratio, i) => {
    const freq = droneBase * ratio;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = "sine";
    osc2.type = "sine";
    osc1.frequency.value = freq;
    osc2.frequency.value = freq * 1.0025; // micro-detune for shimmer
    const dg = ctx.createGain();
    dg.gain.setValueAtTime(0, ctx.currentTime);
    dg.gain.linearRampToValueAtTime(0.055 - i * 0.01, ctx.currentTime + 4 + i * 1.5);
    // Very slow LFO breath effect
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.04 + i * 0.015;
    const lg = ctx.createGain();
    lg.gain.value = 0.018;
    lfo.connect(lg);
    lg.connect(dg.gain);
    lfo.start();
    osc1.connect(dg);
    osc2.connect(dg);
    dg.connect(output);
    osc1.start();
    osc2.start();
  });

  // Crystal / singing bowl strikes — ring out slowly like real bowls
  // Bowl harmonic series differs from standard — inharmonic partials
  const bowlFreqs = [523.25, 392.0, 659.25, 440.0, 587.33, 349.23];
  const bowlSpacing = 6.5;
  const totalBowls = Math.ceil(360 / bowlSpacing);

  for (let i = 0; i < totalBowls; i++) {
    const freq = bowlFreqs[i % bowlFreqs.length];
    const t = ctx.currentTime + 1.5 + i * bowlSpacing;
    const ringDuration = 9;

    const bowlGain = ctx.createGain();
    bowlGain.gain.setValueAtTime(0, t);
    bowlGain.gain.linearRampToValueAtTime(0.22, t + 0.015); // instant strike
    bowlGain.gain.exponentialRampToValueAtTime(0.001, t + ringDuration);
    bowlGain.connect(output);

    // Real singing bowl partials (inharmonic series)
    ([
      [1,     1.0],
      [2.756, 0.28],
      [5.404, 0.13],
      [8.933, 0.06],
    ] as [number, number][]).forEach(([mult, vol]) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = freq * mult;
      const og = ctx.createGain();
      og.gain.value = vol;
      osc.connect(og);
      og.connect(bowlGain);
      osc.start(t);
      osc.stop(t + ringDuration + 0.1);
    });

    // Soft shimmer twin slightly detuned
    const shimOsc = ctx.createOscillator();
    shimOsc.type = "sine";
    shimOsc.frequency.value = freq * 1.004;
    const shimGain = ctx.createGain();
    shimGain.gain.setValueAtTime(0.07, t);
    shimGain.gain.exponentialRampToValueAtTime(0.001, t + ringDuration * 0.6);
    shimOsc.connect(shimGain);
    shimGain.connect(output);
    shimOsc.start(t);
    shimOsc.stop(t + ringDuration);
  }

  return output;
}

// ─── Chime signal for breathing end ────────────────────────────────────────────

function playBreathingChime() {
  try {
    const ctx = new AudioContext();
    const now = ctx.currentTime;
    // Three bell tones — full volume
    [[523.25, 0], [659.25, 0.45], [783.99, 0.9]].forEach(([freq, delay]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, now + delay);
      gain.gain.linearRampToValueAtTime(1.0, now + delay + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 3.0);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + 3.0);
    });
    setTimeout(() => ctx.close(), 5000);
  } catch (_) { /* silently ignore if audio context fails */ }
}

// ─── Tour bubble ───────────────────────────────────────────────────────────────

function TourBubble({
  targetRef,
  accent,
  step,
  total,
  title,
  body,
  onNext,
  onSkip,
}: {
  targetRef: React.RefObject<HTMLElement | null>;
  accent: string;
  step: number;
  total: number;
  title: string;
  body: string;
  onNext: () => void;
  onSkip: () => void;
}) {
  const [layout, setLayout] = useState<{ hl: DOMRect; bx: { top: number; left: number } } | null>(null);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;
    // Clear old layout immediately so no stale bubble shows during transition
    setLayout(null);
    // Instant scroll (no animation) so position is valid on the very next frame
    el.scrollIntoView({ behavior: "instant", block: "center" });
    // Measure on the next animation frame — layout is already settled after instant scroll
    const raf = requestAnimationFrame(() => {
      const hl = el.getBoundingClientRect();
      const bubbleW = 284;
      const gap = 16;
      let top = hl.bottom + gap;
      if (top + 180 > window.innerHeight) top = Math.max(gap, hl.top - 180 - gap);
      const left = Math.max(12, Math.min(hl.left + hl.width / 2 - bubbleW / 2, window.innerWidth - bubbleW - 12));
      setLayout({ hl, bx: { top, left } });
    });
    return () => cancelAnimationFrame(raf);
  }, [targetRef, step]);

  if (!layout) return null;
  const { hl, bx } = layout;

  return createPortal(
    <>
      {/* Dimmed backdrop with spotlight cutout via box-shadow */}
      <div
        style={{
          position: "fixed", inset: 0, zIndex: 9997, pointerEvents: "none",
          boxShadow: `0 0 0 9999px rgba(0,0,0,0.6)`,
          clipPath: `polygon(0% 0%, 0% 100%, ${hl.left - 8}px 100%, ${hl.left - 8}px ${hl.top - 8}px, ${hl.right + 8}px ${hl.top - 8}px, ${hl.right + 8}px ${hl.bottom + 8}px, ${hl.left - 8}px ${hl.bottom + 8}px, ${hl.left - 8}px 100%, 100% 100%, 100% 0%)`,
        }}
      />
      {/* Highlight ring */}
      <div
        style={{
          position: "fixed",
          top: hl.top - 8, left: hl.left - 8,
          width: hl.width + 16, height: hl.height + 16,
          borderRadius: 14,
          border: `2px solid ${accent}`,
          boxShadow: `0 0 20px ${accent}88`,
          pointerEvents: "none",
          zIndex: 9998,
        }}
      />
      {/* Tooltip bubble */}
      <div
        style={{
          position: "fixed", top: bx.top, left: bx.left, width: 284,
          background: "#0d0d0d",
          border: `1px solid ${accent}55`,
          borderRadius: 16,
          padding: "16px 18px",
          zIndex: 9999,
          boxShadow: `0 12px 40px rgba(0,0,0,0.9), 0 0 0 1px ${accent}22`,
        }}
      >
        <p className="font-bold text-sm mb-1.5" style={{ color: accent }}>{title}</p>
        <p className="text-neutral-400 text-xs leading-relaxed mb-4">{body}</p>
        <div className="flex justify-between items-center">
          <span className="text-[10px] text-neutral-600">{step} of {total}</span>
          <div className="flex gap-4">
            <button onClick={onSkip} className="text-xs text-neutral-600 hover:text-neutral-400 transition-colors">Skip tour</button>
            <button
              onClick={onNext}
              className="text-xs font-bold transition-colors"
              style={{ color: accent }}
            >
              {step === total ? "Got it" : "Next →"}
            </button>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}

// ─── Breathing component ───────────────────────────────────────────────────────

function BreathingGuide({
  cycle,
  accent,
  onComplete,
  onStart,
  onStop,
  startBtnRef,
}: {
  cycle: typeof ROOMS["zone"]["breathCycle"];
  accent: string;
  onComplete?: () => void;
  onStart?: () => void;
  onStop?: () => void;
  startBtnRef?: React.RefObject<HTMLButtonElement | null>;
}) {
  const totalDuration = cycle.reduce((s, c) => s + c.duration, 0);
  const [tick, setTick] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTick(t => {
          if (t + 1 >= 30) {
            // Auto-stop at 30 seconds
            setRunning(false);
            setDone(true);
            playBreathingChime();
            onComplete?.();
            return 30;
          }
          return t + 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (!done) setTick(0);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running, done, onComplete]);

  const elapsed = tick % totalDuration;
  let cumulative = 0;
  let phaseIndex = 0;
  let phaseElapsed = 0;
  for (let i = 0; i < cycle.length; i++) {
    if (elapsed < cumulative + cycle[i].duration) {
      phaseIndex = i;
      phaseElapsed = elapsed - cumulative;
      break;
    }
    cumulative += cycle[i].duration;
  }

  const currentPhase = cycle[phaseIndex];
  const progress = phaseElapsed / currentPhase.duration;
  const isInhale = currentPhase.phase === "Inhale";
  const isExhale = currentPhase.phase === "Exhale";
  const circleScale = isInhale ? 0.65 + progress * 0.35
    : isExhale ? 1 - progress * 0.35
    : currentPhase.phase === "Hold" && phaseIndex === 1 ? 1.0
    : 0.65;

  const secondsLeft = currentPhase.duration - phaseElapsed;

  return (
    <div className="flex flex-col items-center gap-6">
      {/* Circle */}
      <div className="relative flex items-center justify-center" style={{ width: 220, height: 220 }}>
        {/* Outer pulse ring */}
        {running && (
          <div
            className="absolute rounded-full transition-all"
            style={{
              width: 220,
              height: 220,
              border: `1px solid ${accent}`,
              opacity: 0.2 + circleScale * 0.3,
              transform: `scale(${circleScale + 0.15})`,
              transition: "transform 0.5s ease, opacity 0.5s ease",
            }}
          />
        )}
        {/* Main breathing circle */}
        <div
          className="rounded-full flex items-center justify-center flex-col gap-1 transition-all"
          style={{
            width: 180,
            height: 180,
            background: `radial-gradient(circle, ${accent}22 0%, ${accent}08 100%)`,
            border: `2px solid ${accent}55`,
            transform: running ? `scale(${circleScale})` : "scale(0.85)",
            transition: "transform 0.5s ease",
            boxShadow: running ? `0 0 40px ${accent}30` : "none",
          }}
        >
          {running ? (
            <>
              <p className="text-white text-lg font-bold" style={{ color: accent }}>{currentPhase.phase}</p>
              <p className="text-neutral-400 text-sm font-mono">{secondsLeft}s</p>
            </>
          ) : (
            <Wind className="w-8 h-8 text-neutral-600" />
          )}
        </div>
      </div>

      {/* Start / Stop / Done */}
      {done ? (
        <div className="flex flex-col items-center gap-2">
          <p className="text-sm font-bold" style={{ color: accent }}>Session complete</p>
          <button
            onClick={() => { setDone(false); setTick(0); }}
            className="text-xs text-neutral-500 hover:text-neutral-300 underline transition-colors"
          >
            Go again
          </button>
        </div>
      ) : (
        <button
          ref={startBtnRef as React.RefObject<HTMLButtonElement>}
          onClick={() => {
            const next = !running;
            setRunning(next);
            if (next) onStart?.();
            else onStop?.();
          }}
          className="px-6 py-2.5 rounded-full text-sm font-bold transition-all"
          style={running
            ? { background: "rgba(255,255,255,0.08)", color: "#9ca3af", border: "1px solid rgba(255,255,255,0.1)" }
            : { background: accent, color: "#000" }
          }
        >
          {running ? "Stop" : "Start Breathing Exercise"}
        </button>
      )}
    </div>
  );
}

// ─── Active room view ──────────────────────────────────────────────────────────

function getMaleVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis?.getVoices() ?? [];
  // Natural/neural voices first, then known male names, then any English
  const preferred = [
    "Google UK English Male",
    "Microsoft Guy Online (Natural) - English (United States)",
    "Microsoft Ryan Online (Natural) - English (United Kingdom)",
    "Microsoft Davis Online (Natural) - English (United States)",
    "Microsoft David Desktop - English (United States)",
    "Daniel",     // macOS
    "Alex",       // macOS
    "Tom",        // macOS
    "Arthur",     // macOS Ventura+
  ];
  for (const name of preferred) {
    const v = voices.find(v => v.name === name);
    if (v) return v;
  }
  return (
    voices.find(v => v.lang.startsWith("en") && /natural|online|neural/i.test(v.name)) ??
    voices.find(v => v.lang.startsWith("en") && /male/i.test(v.name)) ??
    voices.find(v => v.lang.startsWith("en")) ??
    voices[0] ??
    null
  );
}

// Tour step definitions per room
const TOUR_STEPS = {
  zone: [
    {
      title: "Press Start — everything begins at once",
      body: "One tap starts it all: brown noise to block distraction, box breathing to lock you in, and voice affirmations. All three run together for 30 seconds.",
    },
    {
      title: "Brown noise",
      body: "A steady low-frequency sound shown to reduce mental chatter and sharpen focus. It plays during your session — you can toggle it off here if you prefer silence.",
    },
    {
      title: "Voice affirmations",
      body: "A calm voice reads trading mindset cues while you breathe. You can also toggle this on or off independently here.",
    },
  ],
  recovery: [
    {
      title: "Press Start — everything begins at once",
      body: "One tap starts it all: singing bowls to calm your nervous system, 4-7-8 breathing to reset stress, and recovery affirmations. All three for 30 seconds.",
    },
    {
      title: "Singing bowls",
      body: "Resonant tones that shift your nervous system from fight-or-flight to rest. Plays during your session — toggle off here if you want quiet.",
    },
    {
      title: "Voice affirmations",
      body: "A calm voice reads grounding recovery cues while you breathe. Toggle on or off independently here.",
    },
  ],
} as const;

function ActiveRoom({ roomId, onBack }: { roomId: RoomId; onBack: () => void }) {
  const room = ROOMS[roomId];
  const [soundOn, setSoundOn] = useState(false);
  const [voiceOn, setVoiceOn] = useState(false);
  const [quotesActive, setQuotesActive] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(() => Math.floor(Math.random() * room.quotes.length));
  const [elapsed, setElapsed] = useState(0);
  const [tourStep, setTourStep] = useState(1); // 0 = dismissed
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const quoteAutoStopRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Tour element refs
  const soundBtnRef = useRef<HTMLButtonElement>(null);
  const startBtnRef = useRef<HTMLButtonElement>(null);
  const voiceBtnRef = useRef<HTMLButtonElement>(null);

  const tourRefs = [startBtnRef, soundBtnRef, voiceBtnRef] as React.RefObject<HTMLElement | null>[];
  const tourSteps = TOUR_STEPS[roomId];

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  // Block user scrolling while tour is active (but allow programmatic scrollIntoView)
  useEffect(() => {
    if (tourStep <= 0) return;
    const stop = (e: Event) => e.preventDefault();
    document.addEventListener("wheel", stop, { passive: false });
    document.addEventListener("touchmove", stop, { passive: false });
    return () => {
      document.removeEventListener("wheel", stop);
      document.removeEventListener("touchmove", stop);
    };
  }, [tourStep]);

  // Session timer
  useEffect(() => {
    const id = setInterval(() => setElapsed(s => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  // Rotate quote every 5s — only while quotesActive
  useEffect(() => {
    if (!quotesActive) return;
    const id = setInterval(() => {
      setQuoteIndex(i => (i + 1) % room.quotes.length);
    }, 5000);
    return () => clearInterval(id);
  }, [quotesActive, room.quotes.length]);

  // Voice: speak only from the effect (never call directly) to prevent double-speak
  const voiceOnRef = useRef(false);
  voiceOnRef.current = voiceOn;

  const speakQuote = useCallback((text: string) => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    synth.cancel();
    // Small pause after cancel so Chrome doesn't overlap
    setTimeout(() => {
      if (!voiceOnRef.current) return;
      const utter = new SpeechSynthesisUtterance(text);
      const doSpeak = () => {
        const voice = getMaleVoice();
        if (voice) utter.voice = voice;
        utter.rate = 0.9;
        utter.pitch = 0.9;
        utter.volume = 0.8;
        synth.speak(utter);
      };
      if (synth.getVoices().length === 0) {
        synth.addEventListener("voiceschanged", doSpeak, { once: true });
      } else {
        doSpeak();
      }
    }, 120);
  }, []);

  // Only the effect triggers speech — no direct calls in onClick
  useEffect(() => {
    if (!voiceOn) {
      window.speechSynthesis?.cancel();
      return;
    }
    speakQuote(room.quotes[quoteIndex]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quoteIndex, voiceOn]);

  const toggleVoice = useCallback(() => {
    setVoiceOn(v => {
      const next = !v;
      if (next) {
        // Start quote rotation
        setQuotesActive(true);
        // Auto-stop both voice + quotes after 30 seconds
        if (quoteAutoStopRef.current) clearTimeout(quoteAutoStopRef.current);
        quoteAutoStopRef.current = setTimeout(() => {
          window.speechSynthesis?.cancel();
          setVoiceOn(false);
          setQuotesActive(false);
        }, 30000);
      } else {
        // Manual off — cancel timer too
        if (quoteAutoStopRef.current) clearTimeout(quoteAutoStopRef.current);
        setQuotesActive(false);
        window.speechSynthesis?.cancel();
      }
      return next;
    });
  }, []);

  // Stop speech and timers on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
      if (quoteAutoStopRef.current) clearTimeout(quoteAutoStopRef.current);
    };
  }, []);

  const toggleSound = useCallback(() => {
    setSoundOn(on => {
      if (on) {
        // Fade out and close
        const ctx = audioCtxRef.current;
        const gain = gainRef.current;
        if (ctx && gain) {
          gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
          setTimeout(() => ctx.close(), 1200);
        }
        audioCtxRef.current = null;
        gainRef.current = null;
        return false;
      } else {
        // Turn back on
        const ctx = new AudioContext();
        audioCtxRef.current = ctx;
        const source = roomId === "zone" ? createBrownNoise(ctx) : createYogaAmbience(ctx);
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 1.5);
        source.connect(gain);
        gain.connect(ctx.destination);
        gainRef.current = gain;
        return true;
      }
    });
  }, [roomId]);

  // startSession — starts sound, voice, and quotes all at once
  const startSession = useCallback(() => {
    // Start sound
    if (!audioCtxRef.current) {
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;
      const source = roomId === "zone" ? createBrownNoise(ctx) : createYogaAmbience(ctx);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 1.5);
      source.connect(gain);
      gain.connect(ctx.destination);
      gainRef.current = gain;
      setSoundOn(true);
    }
    // Start voice + quotes
    setVoiceOn(true);
    setQuotesActive(true);
    if (quoteAutoStopRef.current) clearTimeout(quoteAutoStopRef.current);
    quoteAutoStopRef.current = setTimeout(() => {
      window.speechSynthesis?.cancel();
      setVoiceOn(false);
      setQuotesActive(false);
    }, 30000);
  }, [roomId]);

  // stopSession — stops sound and voice together
  const stopSession = useCallback(() => {
    // Stop sound
    const ctx = audioCtxRef.current;
    const gain = gainRef.current;
    if (ctx && gain) {
      gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
      setTimeout(() => ctx.close(), 1200);
    }
    audioCtxRef.current = null;
    gainRef.current = null;
    setSoundOn(false);
    // Stop voice
    if (quoteAutoStopRef.current) clearTimeout(quoteAutoStopRef.current);
    window.speechSynthesis?.cancel();
    setVoiceOn(false);
    setQuotesActive(false);
  }, []);

  const accent = room.accent;

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col" style={{ fontFamily: "inherit" }}>
      {/* Top bar */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-neutral-400 hover:text-white text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Leave Room
        </button>
        <div className="text-center">
          <p className="text-white font-bold text-sm">{room.name}</p>
          <p className="text-neutral-500 text-xs">{room.subtitle}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-neutral-500 font-mono text-sm">{formatTime(elapsed)}</span>
          <button
            ref={soundBtnRef}
            onClick={toggleSound}
            className={cn(
              "flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full transition-all",
              soundOn
                ? "text-white"
                : "bg-white/5 text-neutral-400 hover:text-white border border-white/10"
            )}
            style={soundOn ? { background: accent + "33", border: `1px solid ${accent}66`, color: accent } : {}}
          >
            {soundOn ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            {room.soundLabel}
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-12 px-8 py-10 max-w-5xl mx-auto w-full">

        {/* Breathing */}
        <div className="flex flex-col items-center gap-4">
          <div className="text-center mb-2">
            <p className="text-white font-bold text-base">{room.breathLabel}</p>
            <p className="text-neutral-500 text-xs max-w-xs mt-1">{room.breathDesc}</p>
          </div>
          <BreathingGuide
            cycle={room.breathCycle}
            accent={accent}
            startBtnRef={startBtnRef}
            onStart={startSession}
            onStop={stopSession}
            onComplete={stopSession}
          />
          <div className="flex gap-3 mt-1">
            {room.breathCycle.map((c, i) => (
              <div key={i} className="text-center">
                <div className="text-xs font-bold" style={{ color: accent }}>{c.duration}s</div>
                <div className="text-[10px] text-neutral-600">{c.phase}</div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-neutral-600 text-center mt-1">
            Aim for at least <span style={{ color: accent }} className="font-semibold">30 seconds</span> — 3 to 4 full cycles
          </p>
        </div>

        {/* Divider */}
        <div className="hidden lg:block w-px h-64 bg-white/5" />
        <div className="lg:hidden w-full h-px bg-white/5" />

        {/* Quote */}
        <div className="flex flex-col items-center gap-6 max-w-sm text-center">
          <div
            className="rounded-2xl p-8 w-full transition-all duration-1000"
            style={{ background: room.accentDim, border: `1px solid ${accent}22` }}
          >
            <div className="text-3xl mb-4" style={{ color: accent + "88" }}>"</div>
            <p
              key={quoteIndex}
              className="text-white text-lg font-semibold leading-relaxed"
              style={{ animation: "fadeIn 0.8s ease" }}
            >
              {room.quotes[quoteIndex]}
            </p>
          </div>
          <div className="flex gap-2 items-center">
            <button
              onClick={() => setQuoteIndex(i => (i - 1 + room.quotes.length) % room.quotes.length)}
              className="text-xs text-neutral-600 hover:text-neutral-300 px-3 py-1.5 rounded-full border border-white/5 hover:border-white/10 transition-all"
            >
              Previous
            </button>
            <button
              onClick={() => setQuoteIndex(i => (i + 1) % room.quotes.length)}
              className="text-xs text-neutral-600 hover:text-neutral-300 px-3 py-1.5 rounded-full border border-white/5 hover:border-white/10 transition-all"
            >
              Next
            </button>
            <button
              ref={voiceBtnRef}
              onClick={toggleVoice}
              title={voiceOn ? "Turn off voice" : "Read quote aloud"}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition-all"
              style={voiceOn
                ? { color: accent, borderColor: accent + "55", background: accent + "18" }
                : { color: "#4b5563", borderColor: "rgba(255,255,255,0.05)" }
              }
            >
              {voiceOn ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
              {voiceOn ? "Voice on" : "Voice"}
            </button>
          </div>
          <p className="text-neutral-700 text-xs">Quotes rotate every 5 seconds.</p>
        </div>
      </div>

      {/* Tour */}
      {tourStep > 0 && tourStep <= tourSteps.length && (
        <TourBubble
          targetRef={tourRefs[tourStep - 1]}
          accent={accent}
          step={tourStep}
          total={tourSteps.length}
          title={tourSteps[tourStep - 1].title}
          body={tourSteps[tourStep - 1].body}
          onNext={() => {
            if (tourStep >= tourSteps.length) {
              setTourStep(0);
              window.scrollTo({ top: 0, behavior: "instant" });
            } else {
              setTourStep(s => s + 1);
            }
          }}
          onSkip={() => {
            setTourStep(0);
            window.scrollTo({ top: 0, behavior: "instant" });
          }}
        />
      )}
    </div>
  );
}

// ─── Room selection ────────────────────────────────────────────────────────────

function RoomCard({ room, onEnter }: { room: typeof ROOMS["zone"]; onEnter: () => void }) {
  return (
    <button
      onClick={onEnter}
      className="group relative flex flex-col items-start p-8 rounded-3xl border transition-all duration-300 text-left w-full max-w-sm hover:scale-[1.02] active:scale-[0.99]"
      style={{
        background: room.accentDim,
        border: `1px solid ${room.accent}33`,
      }}
    >
      <div
        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-all"
        style={{ background: room.accent + "22", border: `1px solid ${room.accent}44` }}
      >
        <div className="w-3 h-3 rounded-full" style={{ background: room.accent }} />
      </div>
      <p className="text-white font-bold text-xl mb-1">{room.name}</p>
      <p className="text-xs font-semibold mb-3" style={{ color: room.accent }}>{room.subtitle}</p>
      <p className="text-neutral-400 text-sm leading-relaxed mb-6">{room.description}</p>
      <div className="flex items-center gap-2 text-xs font-bold" style={{ color: room.accent }}>
        Enter Room
        <ArrowLeft className="w-3 h-3 rotate-180" />
      </div>
      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{ boxShadow: `0 0 60px ${room.accent}18` }}
      />
    </button>
  );
}

// ─── Main page ─────────────────────────────────────────────────────────────────

export default function MindsetPage() {
  const [, navigate] = useLocation();
  const [activeRoom, setActiveRoom] = useState<RoomId | null>(null);

  if (activeRoom) {
    return <ActiveRoom roomId={activeRoom} onBack={() => setActiveRoom(null)} />;
  }

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col">
      {/* Top bar */}
      <div className="flex items-center px-6 py-4 border-b border-white/5">
        <button
          onClick={() => navigate("/today")}
          className="flex items-center gap-2 text-neutral-400 hover:text-white text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16">
        <div className="text-center mb-16 max-w-lg">
          <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-600 mb-3">Mental Edge</p>
          <h1 className="text-4xl font-bold text-white mb-4">The Mind Room</h1>
          <p className="text-neutral-400 text-base leading-relaxed">
            Trading is 80% psychology. Choose the room that fits where you are right now.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 w-full max-w-2xl">
          <RoomCard room={ROOMS.zone} onEnter={() => setActiveRoom("zone")} />
          <RoomCard room={ROOMS.recovery} onEnter={() => setActiveRoom("recovery")} />
        </div>

        <p className="text-neutral-700 text-xs mt-12 text-center max-w-md">
          Each room includes ambient audio, a guided breathing exercise, and rotating mental cues. No tracking, no scores — just you and your mindset.
        </p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
