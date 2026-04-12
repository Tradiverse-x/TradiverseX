import { useState, useRef, useEffect, useCallback } from "react";
import { MessageCircle, X, Send, Loader2, Bot, RotateCcw } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";

const GOLD = "#D4A017";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "What is a trailing drawdown?",
  "How does the Beginner Path work?",
  "What's included in Pro Tools?",
  "How do I pass my combine?",
  "What is Premium membership?",
];

function TypingDots() {
  return (
    <div className="flex items-center gap-1 py-1 px-1">
      {[0, 1, 2].map(i => (
        <div
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-bounce"
          style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.8s" }}
        />
      ))}
    </div>
  );
}

function parseMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`(.*?)`/g, '<code class="bg-neutral-100 px-1 rounded text-[11px]">$1</code>')
    .replace(/^- (.+)$/gm, '<li class="ml-3 list-disc">$1</li>')
    .replace(/(<li.*<\/li>(\n|$))+/g, '<ul class="my-1 space-y-0.5">$&</ul>')
    .replace(/\n/g, "<br/>");
}

export default function AIChatBubble() {
  const { user } = useAuth();
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [convId, setConvId] = useState<number | null>(null);
  const [unread, setUnread] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (open) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 100);
      setUnread(false);
    }
  }, [open, messages, scrollToBottom]);

  const ensureConversation = async (): Promise<number> => {
    if (convId) return convId;
    const res = await fetch("/api/openai/conversations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Tradiverse AI Chat" }),
    });
    const data = await res.json();
    setConvId(data.id);
    return data.id;
  };

  const sendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: text.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const id = await ensureConversation();
      const res = await fetch(`/api/openai/conversations/${id}/messages`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: text.trim() }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        const errMsg = err.error || "Something went wrong. Please try again.";
        setMessages(prev => [...prev, { id: crypto.randomUUID(), role: "assistant", content: errMsg }]);
        setLoading(false);
        return;
      }

      if (!res.body) throw new Error("No response body");

      const assistantId = crypto.randomUUID();
      setMessages(prev => [...prev, { id: assistantId, role: "assistant", content: "" }]);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          try {
            const json = JSON.parse(line.slice(6));
            if (json.done) break;
            if (json.content) {
              setMessages(prev =>
                prev.map(m =>
                  m.id === assistantId ? { ...m, content: m.content + json.content } : m
                )
              );
            }
          } catch {}
        }
      }
    } catch (e) {
      setMessages(prev => [...prev, {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "Sorry, something went wrong. Please try again or email support@tradiversehq.com for support.",
      }]);
    } finally {
      setLoading(false);
      if (!open) setUnread(true);
    }
  };

  const reset = async () => {
    if (convId) {
      try { await fetch(`/api/openai/conversations/${convId}`, { method: "DELETE" }); } catch {}
    }
    setConvId(null);
    setMessages([]);
    setInput("");
  };

  if (!user) return null;
  if (location === "/simulator") return null;

  return (
    <>
      {open && (
        <div
          className="fixed bottom-20 right-4 sm:right-6 w-[calc(100vw-2rem)] sm:w-[370px] max-h-[520px] rounded-3xl shadow-2xl flex flex-col overflow-hidden z-50"
          style={{ background: "#fff", border: "1px solid #e5e5e5", boxShadow: "0 8px 40px rgba(0,0,0,0.18)" }}
        >
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3.5 flex-shrink-0" style={{ background: "#0a0a0a" }}>
            <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `rgba(212,160,23,0.15)`, border: `1px solid rgba(212,160,23,0.3)` }}>
              <Bot className="w-4 h-4" style={{ color: GOLD }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-bold text-sm leading-tight">Tradiverse AI</p>
              <p className="text-neutral-500 text-[10px]">Trading education assistant</p>
            </div>
            <button
              onClick={reset}
              className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors mr-1"
              title="New conversation"
            >
              <RotateCcw className="w-3.5 h-3.5 text-neutral-500" />
            </button>
            <button
              onClick={() => setOpen(false)}
              className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4 text-neutral-400" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0" style={{ maxHeight: "350px" }}>
            {messages.length === 0 && (
              <div className="space-y-4">
                <div className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(212,160,23,0.1)" }}>
                    <Bot className="w-3.5 h-3.5" style={{ color: GOLD }} />
                  </div>
                  <div className="rounded-2xl rounded-tl-sm px-3.5 py-2.5 max-w-[85%]" style={{ background: "#f5f5f5" }}>
                    <p className="text-sm text-neutral-800">
                      Hi {user.name?.split(" ")[0] || "there"}! I'm your Tradiverse AI assistant. I can answer questions about our lessons, strategies, prop firm combines, and platform features.
                    </p>
                    <p className="text-xs text-neutral-400 mt-1">What would you like to know?</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pl-9">
                  {SUGGESTIONS.map(s => (
                    <button
                      key={s}
                      onClick={() => sendMessage(s)}
                      className="text-[11px] font-medium px-3 py-1.5 rounded-full transition-all hover:opacity-80"
                      style={{ background: "rgba(212,160,23,0.08)", color: GOLD, border: `1px solid rgba(212,160,23,0.2)` }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map(msg => (
              <div key={msg.id} className={cn("flex gap-2.5", msg.role === "user" && "justify-end")}>
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: "rgba(212,160,23,0.1)" }}>
                    <Bot className="w-3.5 h-3.5" style={{ color: GOLD }} />
                  </div>
                )}
                <div
                  className={cn("rounded-2xl px-3.5 py-2.5 max-w-[85%] text-sm", msg.role === "user" ? "rounded-tr-sm" : "rounded-tl-sm")}
                  style={{
                    background: msg.role === "user" ? "#0a0a0a" : "#f5f5f5",
                    color: msg.role === "user" ? "#fff" : "#1a1a1a",
                  }}
                >
                  {msg.content === "" && msg.role === "assistant" ? (
                    <TypingDots />
                  ) : (
                    <div
                      className="leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: parseMarkdown(msg.content) }}
                    />
                  )}
                </div>
              </div>
            ))}

            {loading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex gap-2.5">
                <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(212,160,23,0.1)" }}>
                  <Bot className="w-3.5 h-3.5" style={{ color: GOLD }} />
                </div>
                <div className="rounded-2xl rounded-tl-sm px-3.5 py-2.5" style={{ background: "#f5f5f5" }}>
                  <TypingDots />
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="flex-shrink-0 px-3 py-3 border-t border-neutral-100">
            <form
              onSubmit={e => { e.preventDefault(); sendMessage(input); }}
              className="flex items-center gap-2 rounded-2xl px-3 py-2"
              style={{ background: "#f5f5f5", border: "1px solid #e5e5e5" }}
            >
              <input
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value.slice(0, 1000))}
                placeholder="Ask about lessons, strategies..."
                className="flex-1 bg-transparent text-sm text-neutral-800 placeholder-neutral-400 outline-none"
                disabled={loading}
                maxLength={1000}
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="w-7 h-7 rounded-full flex items-center justify-center transition-all disabled:opacity-30"
                style={{ background: "#0a0a0a" }}
              >
                {loading ? <Loader2 className="w-3.5 h-3.5 text-white animate-spin" /> : <Send className="w-3.5 h-3.5 text-white" />}
              </button>
            </form>
            <div className="flex items-center justify-between mt-1.5 px-0.5">
              <p className="text-[9px] text-neutral-300">Tradiverse AI · Education content only · Not financial advice</p>
              {input.length > 800 && (
                <p className={cn("text-[9px] font-medium", input.length >= 1000 ? "text-red-400" : "text-neutral-400")}>
                  {input.length}/1000
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Bubble trigger */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-5 right-4 sm:right-6 w-13 h-13 rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-105 z-50"
        style={{
          width: 52,
          height: 52,
          background: open ? "#0a0a0a" : `linear-gradient(135deg, ${GOLD} 0%, #F0C040 100%)`,
          boxShadow: open ? "0 4px 20px rgba(0,0,0,0.3)" : `0 4px 20px rgba(212,160,23,0.4)`,
        }}
      >
        {open ? (
          <X className="w-5 h-5 text-white" />
        ) : (
          <MessageCircle className="w-5 h-5 text-neutral-900" />
        )}
        {unread && !open && (
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-red-500 border-2 border-white" />
        )}
      </button>
    </>
  );
}
