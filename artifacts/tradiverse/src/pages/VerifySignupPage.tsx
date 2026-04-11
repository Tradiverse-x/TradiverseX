import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/context/AuthContext";

export default function VerifySignupPage() {
  const [, navigate] = useLocation();
  const { loginDirect } = useAuth();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get("token");
    if (!token) { setStatus("error"); setErrorMsg("Invalid link. Please sign up again."); return; }

    fetch("/api/auth/complete-signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    })
      .then(r => r.json())
      .then(data => {
        if (data.error) { setStatus("error"); setErrorMsg(data.error); return; }
        loginDirect(data);
        setStatus("success");
        setTimeout(() => navigate("/today"), 2000);
      })
      .catch(() => { setStatus("error"); setErrorMsg("Something went wrong. Please try again."); });
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4" style={{ background: "#000" }}>
      <div style={{ maxWidth: 400, width: "100%", background: "#111", border: "1px solid #222", borderRadius: 20, padding: "48px 40px", textAlign: "center" }}>
        {status === "loading" && (
          <>
            <div className="w-10 h-10 border-2 border-neutral-700 border-t-yellow-500 rounded-full animate-spin mx-auto mb-6" />
            <p style={{ color: "#888", fontSize: 15 }}>Activating your account…</p>
          </>
        )}
        {status === "success" && (
          <>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(196,145,42,0.1)", border: "1px solid rgba(196,145,42,0.25)" }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C4912A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5"/>
              </svg>
            </div>
            <h1 style={{ color: "#fff", fontSize: 22, fontWeight: 800, marginBottom: 8 }}>You're in.</h1>
            <p style={{ color: "#888", fontSize: 14, lineHeight: 1.6 }}>
              Your account is active. Taking you to your dashboard now…
            </p>
          </>
        )}
        {status === "error" && (
          <>
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/><path d="m15 9-6 6M9 9l6 6"/>
              </svg>
            </div>
            <h1 style={{ color: "#fff", fontSize: 20, fontWeight: 800, marginBottom: 8 }}>Link expired</h1>
            <p style={{ color: "#888", fontSize: 14, lineHeight: 1.6, marginBottom: 24 }}>{errorMsg}</p>
            <a
              href="/"
              style={{ display: "inline-block", background: "linear-gradient(135deg,#e8b84b,#C4912A)", color: "#000", fontWeight: 700, fontSize: 14, padding: "12px 28px", borderRadius: 12, textDecoration: "none" }}
            >
              Sign Up Again
            </a>
          </>
        )}
      </div>
    </div>
  );
}
