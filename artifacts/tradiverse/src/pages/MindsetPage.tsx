import { useState, useEffect, useRef, useCallback } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Volume2, VolumeX, Wind } from "lucide-react";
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
    soundLabel: "Piano Ambience",
  },
} as const;

type RoomId = keyof typeof ROOMS;

// ─── Audio engine ──────────────────────────────────────────────────────────────

function createBrownNoise(ctx: AudioContext): AudioNode {
  const bufferSize = 2 * ctx.sampleRate;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    data[i] = (lastOut + 0.02 * white) / 1.02;
    lastOut = data[i];
    data[i] *= 3.5;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 400;
  source.connect(filter);
  source.start();
  return filter;
}

function createCalmPiano(ctx: AudioContext): AudioNode {
  const output = ctx.createGain();
  output.gain.value = 1;

  // Simple room reverb using delay
  const delay = ctx.createDelay(2);
  delay.delayTime.value = 0.25;
  const delayGain = ctx.createGain();
  delayGain.gain.value = 0.28;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.35;
  delay.connect(feedback);
  feedback.connect(delay);
  delay.connect(delayGain);
  delayGain.connect(output);

  // Pentatonic scale in C major (Hz) — peaceful, no tension
  const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];

  // Gentle ambient melody pattern — rises and falls slowly
  const melody = [0, 2, 4, 5, 4, 7, 5, 4, 2, 0, 1, 2, 4, 5, 4, 2, 3, 4, 5, 7, 5, 4, 2, 0];

  // Pre-schedule 6 minutes of notes — when AudioContext closes, all stop automatically
  const noteSpacing = 2.6;
  const totalNotes = Math.ceil(360 / noteSpacing);

  for (let i = 0; i < totalNotes; i++) {
    const noteIdx = melody[i % melody.length];
    const freq = scale[noteIdx];
    const startTime = ctx.currentTime + 0.3 + i * noteSpacing;
    const duration = noteSpacing * 1.4;

    // Occasionally add a soft bass note an octave below for warmth
    const addBass = i % 4 === 0;

    const playTone = (f: number, vol: number) => {
      const noteGain = ctx.createGain();
      // Piano envelope: very fast attack, quick decay to sustain, long release
      noteGain.gain.setValueAtTime(0, startTime);
      noteGain.gain.linearRampToValueAtTime(vol, startTime + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(vol * 0.4, startTime + 0.4);
      noteGain.gain.setValueAtTime(vol * 0.4, startTime + duration - 0.6);
      noteGain.gain.linearRampToValueAtTime(0, startTime + duration);
      noteGain.connect(output);
      noteGain.connect(delay);

      // Harmonics that give piano its character
      const harmonics: [number, number, OscillatorType][] = [
        [1, 1.0, "sine"],
        [2, 0.45, "sine"],
        [3, 0.2, "sine"],
        [4, 0.1, "sine"],
        [6, 0.04, "sine"],
      ];
      harmonics.forEach(([mult, gain, type]) => {
        const osc = ctx.createOscillator();
        osc.type = type;
        osc.frequency.value = f * mult;
        const oscGain = ctx.createGain();
        oscGain.gain.value = gain;
        osc.connect(oscGain);
        oscGain.connect(noteGain);
        osc.start(startTime);
        osc.stop(startTime + duration + 0.1);
      });
    };

    playTone(freq, 0.14);
    if (addBass) playTone(freq / 2, 0.06);
  }

  return output;
}

// ─── Breathing component ───────────────────────────────────────────────────────

function BreathingGuide({ cycle, accent }: { cycle: typeof ROOMS["zone"]["breathCycle"]; accent: string }) {
  const totalDuration = cycle.reduce((s, c) => s + c.duration, 0);
  const [tick, setTick] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setTick(t => t + 1), 1000);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setTick(0);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [running]);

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

      {/* Start / Stop */}
      <button
        onClick={() => setRunning(r => !r)}
        className="px-6 py-2.5 rounded-full text-sm font-bold transition-all"
        style={running
          ? { background: "rgba(255,255,255,0.08)", color: "#9ca3af", border: "1px solid rgba(255,255,255,0.1)" }
          : { background: accent, color: "#000" }
        }
      >
        {running ? "Stop Breathing Exercise" : "Start Breathing Exercise"}
      </button>
    </div>
  );
}

// ─── Active room view ──────────────────────────────────────────────────────────

function ActiveRoom({ roomId, onBack }: { roomId: RoomId; onBack: () => void }) {
  const room = ROOMS[roomId];
  const [soundOn, setSoundOn] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState(() => Math.floor(Math.random() * room.quotes.length));
  const [elapsed, setElapsed] = useState(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  // Timer
  useEffect(() => {
    const id = setInterval(() => setElapsed(s => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  // Rotate quote every 30s
  useEffect(() => {
    const id = setInterval(() => {
      setQuoteIndex(i => (i + 1) % room.quotes.length);
    }, 30000);
    return () => clearInterval(id);
  }, [room.quotes.length]);

  const toggleSound = useCallback(() => {
    if (!soundOn) {
      const ctx = new AudioContext();
      audioCtxRef.current = ctx;
      const source = roomId === "zone" ? createBrownNoise(ctx) : createCalmPiano(ctx);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 1.5);
      source.connect(gain);
      gain.connect(ctx.destination);
      gainRef.current = gain;
      setSoundOn(true);
    } else {
      const ctx = audioCtxRef.current;
      const gain = gainRef.current;
      if (ctx && gain) {
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 1);
        setTimeout(() => ctx.close(), 1200);
      }
      audioCtxRef.current = null;
      gainRef.current = null;
      setSoundOn(false);
    }
  }, [soundOn, roomId]);

  useEffect(() => {
    return () => {
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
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
          <BreathingGuide cycle={room.breathCycle} accent={accent} />
          <div className="flex gap-3 mt-1">
            {room.breathCycle.map((c, i) => (
              <div key={i} className="text-center">
                <div className="text-xs font-bold" style={{ color: accent }}>{c.duration}s</div>
                <div className="text-[10px] text-neutral-600">{c.phase}</div>
              </div>
            ))}
          </div>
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
          <div className="flex gap-2">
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
          </div>
          <p className="text-neutral-700 text-xs">Quotes rotate automatically every 30 seconds.</p>
        </div>
      </div>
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
