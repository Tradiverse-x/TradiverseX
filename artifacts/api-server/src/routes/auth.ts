import { Router } from "express";
import { db, users } from "@workspace/db";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { Resend } from "resend";
import crypto from "crypto";

const router = Router();
const SALT_ROUNDS = 12;
const FROM_EMAIL = process.env.FROM_EMAIL || "noreply@tradiversehq.com";
const APP_URL = process.env.APP_URL || "https://tradiversehq.com";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

function generateReferralCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "TX";
  for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return code;
}

function isEffectivelyPremium(u: { isPremium: boolean; premiumExpiresAt?: Date | null }): boolean {
  if (u.isPremium) return true;
  if (!u.premiumExpiresAt) return false;
  return new Date(u.premiumExpiresAt) > new Date();
}

function toUserResponse(u: {
  email: string; name: string; isPremium: boolean; hasProTools: boolean;
  tourDone?: boolean | null;
  picture?: string | null; googleId?: string | null;
  referralCode?: string | null; premiumExpiresAt?: Date | null;
}) {
  return {
    email: u.email,
    name: u.name,
    isPremium: isEffectivelyPremium(u),
    hasProTools: u.hasProTools,
    tourDone: u.tourDone ?? false,
    picture: u.picture ?? undefined,
    googleId: u.googleId ?? undefined,
    referralCode: u.referralCode ?? undefined,
    premiumExpiresAt: u.premiumExpiresAt?.toISOString() ?? undefined,
  };
}

// In-memory verification code store: email → { code, expires }
const verificationCodes = new Map<string, { code: string; expires: number }>();

// In-memory pending signup store: token → { name, email, hashedPassword, expires }
const pendingSignups = new Map<string, { name: string; email: string; hashedPassword: string; expires: number }>();

function isBcryptHash(val: string): boolean {
  return val.startsWith("$2a$") || val.startsWith("$2b$") || val.startsWith("$2y$");
}

router.post("/signup", async (req, res) => {
  try {
    const { email, password, name, googleId, picture } = req.body as {
      email: string; password: string; name: string; googleId?: string; picture?: string;
    };
    if (!email || !name) { res.status(400).json({ error: "Email and name are required." }); return; }
    if (!googleId && (!password || password.length < 6)) {
      res.status(400).json({ error: "Password must be at least 6 characters." }); return;
    }

    const key = email.toLowerCase().trim();
    const existing = await db.select().from(users).where(eq(users.email, key));
    if (existing.length > 0) { res.status(409).json({ error: "An account with this email already exists." }); return; }

    const hashedPassword = password ? await bcrypt.hash(password, SALT_ROUNDS) : "";

    let refCode: string | null = null;
    let attempts = 0;
    while (!refCode && attempts < 10) {
      const candidate = generateReferralCode();
      const existing = await db.select({ email: users.email }).from(users).where(eq(users.referralCode, candidate));
      if (existing.length === 0) refCode = candidate;
      attempts++;
    }

    const [user] = await db.insert(users).values({
      email: key,
      name,
      password: hashedPassword,
      isPremium: false,
      hasProTools: false,
      googleId: googleId ?? null,
      picture: picture ?? null,
      referralCode: refCode,
    }).returning();

    res.status(201).json(toUserResponse(user));
  } catch (err) {
    res.status(500).json({ error: "Server error during signup." });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body as { email: string; password: string };
    const key = email.toLowerCase().trim();
    const [user] = await db.select().from(users).where(eq(users.email, key));
    if (!user) { res.status(401).json({ error: "No account found with that email." }); return; }

    if (user.password) {
      if (isBcryptHash(user.password)) {
        // Modern hashed password
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) { res.status(401).json({ error: "Incorrect password." }); return; }
      } else {
        // Legacy plain-text password — verify then silently upgrade to hash
        if (user.password !== password) { res.status(401).json({ error: "Incorrect password." }); return; }
        const upgraded = await bcrypt.hash(password, SALT_ROUNDS);
        await db.update(users).set({ password: upgraded }).where(eq(users.email, key));
      }
    }

    res.json(toUserResponse(user));
  } catch (err) {
    res.status(500).json({ error: "Server error during login." });
  }
});

async function ensureReferralCode(userEmail: string, currentCode: string | null): Promise<string | null> {
  if (currentCode) return currentCode;
  let refCode: string | null = null;
  let attempts = 0;
  while (!refCode && attempts < 10) {
    const candidate = generateReferralCode();
    const ex = await db.select({ email: users.email }).from(users).where(eq(users.referralCode, candidate));
    if (ex.length === 0) refCode = candidate;
    attempts++;
  }
  if (refCode) await db.update(users).set({ referralCode: refCode }).where(eq(users.email, userEmail));
  return refCode;
}

router.get("/user/:email", async (req, res) => {
  try {
    const key = decodeURIComponent(req.params.email).toLowerCase().trim();
    const [user] = await db.select().from(users).where(eq(users.email, key));
    if (!user) { res.status(404).json({ error: "User not found." }); return; }
    const finalCode = await ensureReferralCode(key, user.referralCode ?? null);
    res.json(toUserResponse({ ...user, referralCode: finalCode }));
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

router.post("/google", async (req, res) => {
  try {
    const { email, name, googleId, picture } = req.body as {
      email: string; name: string; googleId: string; picture?: string;
    };
    const key = email.toLowerCase().trim();
    const existing = await db.select().from(users).where(eq(users.email, key));

    if (existing.length > 0) {
      await db.update(users).set({ name, googleId, picture: picture ?? null }).where(eq(users.email, key));
      const [updated] = await db.select().from(users).where(eq(users.email, key));
      res.json(toUserResponse(updated));
    } else {
      let refCode: string | null = null;
      let attempts = 0;
      while (!refCode && attempts < 10) {
        const candidate = generateReferralCode();
        const ex = await db.select({ email: users.email }).from(users).where(eq(users.referralCode, candidate));
        if (ex.length === 0) refCode = candidate;
        attempts++;
      }
      const [user] = await db.insert(users).values({
        email: key, name, password: "", isPremium: false, hasProTools: false, googleId, picture: picture ?? null, referralCode: refCode,
      }).returning();
      res.status(201).json(toUserResponse(user));
    }
  } catch (err) {
    res.status(500).json({ error: "Server error during Google login." });
  }
});

const ACTIVATION_SECRET = process.env.ACTIVATION_SECRET;

function checkActivationToken(token: unknown): boolean {
  if (!ACTIVATION_SECRET) return false;
  if (typeof token !== "string" || !token) return false;
  return token === ACTIVATION_SECRET;
}

router.post("/activate-premium", async (req, res) => {
  try {
    const { email, token } = req.body as { email: string; token?: string };
    if (!checkActivationToken(token)) {
      res.status(403).json({ error: "Invalid activation token." });
      return;
    }
    const key = email.toLowerCase().trim();
    await db.update(users).set({ isPremium: true }).where(eq(users.email, key));
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

router.post("/activate-protools", async (req, res) => {
  try {
    const { email, token } = req.body as { email: string; token?: string };
    if (!checkActivationToken(token)) {
      res.status(403).json({ error: "Invalid activation token." });
      return;
    }
    const key = email.toLowerCase().trim();
    await db.update(users).set({ hasProTools: true }).where(eq(users.email, key));
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

router.post("/mark-tour-done", async (req, res) => {
  try {
    const { email } = req.body as { email: string };
    if (!email) { res.status(400).json({ error: "Email required." }); return; }
    const key = email.toLowerCase().trim();
    await db.update(users).set({ tourDone: true }).where(eq(users.email, key));
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

router.post("/change-password", async (req, res) => {
  try {
    const { email, newPassword } = req.body as { email: string; newPassword: string };
    if (!newPassword || newPassword.length < 6) { res.status(400).json({ error: "Password must be at least 6 characters." }); return; }
    const key = email.toLowerCase().trim();
    const [user] = await db.select().from(users).where(eq(users.email, key));
    if (!user) { res.status(404).json({ error: "Account not found." }); return; }
    const hashed = await bcrypt.hash(newPassword, SALT_ROUNDS);
    await db.update(users).set({ password: hashed }).where(eq(users.email, key));
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: "Server error." });
  }
});

// Initiate signup: hash password, store pending, send welcome+verify email
router.post("/initiate-signup", async (req, res) => {
  try {
    const { email, name, password } = req.body as { email: string; name: string; password: string };
    if (!email || !name || !password) { res.status(400).json({ error: "All fields required." }); return; }
    if (password.length < 6) { res.status(400).json({ error: "Password must be at least 6 characters." }); return; }

    const key = email.toLowerCase().trim();
    const rawFirst = name.trim().split(/\s+/)[0] || name.trim();
    const firstName = rawFirst.charAt(0).toUpperCase() + rawFirst.slice(1).toLowerCase();

    const existing = await db.select().from(users).where(eq(users.email, key));
    if (existing.length > 0) { res.status(409).json({ error: "An account with this email already exists." }); return; }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const token = crypto.randomBytes(32).toString("hex");
    const expires = Date.now() + 30 * 60 * 1000; // 30 minutes

    // Remove any previous pending signup for this email
    for (const [k, v] of pendingSignups.entries()) {
      if (v.email === key) pendingSignups.delete(k);
    }
    pendingSignups.set(token, { name, email: key, hashedPassword, expires });

    const verifyLink = `${APP_URL}/verify-signup?token=${token}`;
    const resend = getResend();
    if (!resend) {
      console.error("[initiate-signup] RESEND_API_KEY not set — skipping email");
    } else {
      console.log(`[initiate-signup] Sending email to ${key} from ${FROM_EMAIL}`);
      const emailResult = await resend.emails.send({
        from: FROM_EMAIL,
        to: key,
        subject: `Welcome to Tradiverse.X, ${firstName} — activate your account`,
        html: `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:40px 16px;">
  <tr><td align="center">
    <table width="100%" style="max-width:520px;background:#111;border-radius:20px;border:1px solid #222;overflow:hidden;">

      <!-- Header -->
      <tr><td style="background:#000;padding:32px 40px;text-align:center;border-bottom:1px solid #1a1a1a;">
        <img src="${APP_URL}/logo-full-v3.png" alt="Tradiverse.X" style="height:320px;max-width:600px;" />
      </td></tr>

      <!-- Body -->
      <tr><td style="padding:40px 40px 32px;">
        <h1 style="margin:0 0 10px;font-size:26px;font-weight:800;color:#fff;line-height:1.2;">
          Welcome, ${firstName}.
        </h1>
        <p style="margin:0 0 28px;font-size:15px;color:#888;line-height:1.75;">
          You're about to build the foundation that most traders skip — and that's exactly why they struggle. At Tradiverse.X, we take you from the ground up: chart reading, risk control, market structure, and into Smart Money Concepts that professionals actually use. By the end, you won't just understand trading. You'll trade with conviction.
        </p>

        <!-- Feature cards -->
        <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
          <tr><td style="padding:12px 16px;background:#181818;border-radius:10px;border-left:3px solid #C4912A;">
            <p style="margin:0 0 3px;font-size:11px;font-weight:700;color:#C4912A;letter-spacing:0.08em;text-transform:uppercase;">Lessons</p>
            <p style="margin:0;font-size:13px;color:#aaa;line-height:1.5;">18 structured lessons from candlestick basics to Order Blocks and Fair Value Gaps</p>
          </td></tr>
          <tr><td style="padding:6px 0;"></td></tr>
          <tr><td style="padding:12px 16px;background:#181818;border-radius:10px;border-left:3px solid #C4912A;">
            <p style="margin:0 0 3px;font-size:11px;font-weight:700;color:#C4912A;letter-spacing:0.08em;text-transform:uppercase;">Quizzes</p>
            <p style="margin:0;font-size:13px;color:#aaa;line-height:1.5;">Test your understanding after every lesson so nothing gets skipped</p>
          </td></tr>
          <tr><td style="padding:6px 0;"></td></tr>
          <tr><td style="padding:12px 16px;background:#181818;border-radius:10px;border-left:3px solid #C4912A;">
            <p style="margin:0 0 3px;font-size:11px;font-weight:700;color:#C4912A;letter-spacing:0.08em;text-transform:uppercase;">Market Pricing</p>
            <p style="margin:0;font-size:13px;color:#aaa;line-height:1.5;">Live prices and daily market news so you stay connected to what's moving</p>
          </td></tr>
          <tr><td style="padding:6px 0;"></td></tr>
          <tr><td style="padding:12px 16px;background:#181818;border-radius:10px;border-left:3px solid #C4912A;">
            <p style="margin:0 0 3px;font-size:11px;font-weight:700;color:#C4912A;letter-spacing:0.08em;text-transform:uppercase;">Journal</p>
            <p style="margin:0;font-size:13px;color:#aaa;line-height:1.5;">Log your trades, track your progress, and spot patterns in your performance</p>
          </td></tr>
          <tr><td style="padding:6px 0;"></td></tr>
          <tr><td style="padding:14px 16px;background:linear-gradient(135deg,#1a1200,#110d00);border-radius:10px;border:1px solid #C4912A;">
            <p style="margin:0 0 3px;font-size:11px;font-weight:700;color:#C4912A;letter-spacing:0.08em;text-transform:uppercase;">Pro Tools &amp; Combine Prep</p>
            <p style="margin:0;font-size:13px;color:#bba060;line-height:1.5;">Advanced charting tools, trade calculators, and a dedicated Combine Prep program to help you pass your funded account challenge</p>
          </td></tr>
        </table>

        <!-- Divider -->
        <hr style="border:none;border-top:1px solid #222;margin:0 0 28px;" />

        <p style="margin:0 0 20px;font-size:14px;color:#bbb;line-height:1.6;">
          Click the button below to verify your email and activate your account. This link expires in <strong style="color:#C4912A;">30 minutes</strong>.
        </p>

        <!-- CTA button -->
        <div style="text-align:center;margin-bottom:28px;">
          <a href="${verifyLink}" style="display:inline-block;background:linear-gradient(135deg,#e8b84b,#C4912A);color:#000;font-weight:800;font-size:15px;padding:16px 36px;border-radius:12px;text-decoration:none;letter-spacing:0.01em;">
            Activate My Account
          </a>
        </div>

        <p style="margin:0;font-size:13px;color:#444;line-height:1.6;">
          If the button doesn't work, copy and paste this link into your browser:<br/>
          <a href="${verifyLink}" style="color:#666;word-break:break-all;">${verifyLink}</a>
        </p>
      </td></tr>

      <!-- Footer -->
      <tr><td style="background:#0d0d0d;padding:20px 40px;border-top:1px solid #1a1a1a;text-align:center;">
        <p style="margin:0 0 6px;font-size:11px;color:#444;line-height:1.6;">
          You're receiving this because you signed up at <a href="${APP_URL}" style="color:#555;text-decoration:none;">tradiversehq.com</a>.
        </p>
        <p style="margin:0;font-size:11px;color:#333;line-height:1.6;">
          <a href="mailto:support@tradiversehq.com?subject=Unsubscribe" style="color:#444;text-decoration:underline;">Unsubscribe</a>
          &nbsp;·&nbsp; © 2026 Tradiverse.X
        </p>
      </td></tr>

    </table>
  </td></tr>
</table>
</body>
</html>
        `,
      });
      if (emailResult.error) {
        console.error("[initiate-signup] Resend error:", JSON.stringify(emailResult.error));
      } else {
        console.log("[initiate-signup] Email sent successfully, id:", emailResult.data?.id);
      }
    }

    res.json({ ok: true });
  } catch (err) {
    console.error("[initiate-signup] Caught exception:", err);
    res.status(500).json({ error: "Server error during signup." });
  }
});

// Complete signup via email link token
router.post("/complete-signup", async (req, res) => {
  try {
    const { token } = req.body as { token: string };
    if (!token) { res.status(400).json({ error: "Token required." }); return; }

    const pending = pendingSignups.get(token);
    if (!pending) { res.status(400).json({ error: "Invalid or expired link. Please sign up again." }); return; }
    if (Date.now() > pending.expires) {
      pendingSignups.delete(token);
      res.status(400).json({ error: "This link has expired. Please sign up again." }); return;
    }

    pendingSignups.delete(token);

    const existing = await db.select().from(users).where(eq(users.email, pending.email));
    if (existing.length > 0) {
      // Account already exists — just return it (idempotent)
      const u = existing[0];
      res.json({ email: u.email, name: u.name, isPremium: u.isPremium, hasProTools: u.hasProTools });
      return;
    }

    let refCode: string | null = null;
    let attempts = 0;
    while (!refCode && attempts < 10) {
      const candidate = generateReferralCode();
      const ex = await db.select({ email: users.email }).from(users).where(eq(users.referralCode, candidate));
      if (ex.length === 0) refCode = candidate;
      attempts++;
    }

    const [user] = await db.insert(users).values({
      email: pending.email, name: pending.name, password: pending.hashedPassword,
      isPremium: false, hasProTools: false, googleId: null, picture: null, referralCode: refCode,
    }).returning();

    res.status(201).json(toUserResponse(user));
  } catch {
    res.status(500).json({ error: "Server error completing signup." });
  }
});

// Send a 6-digit email verification code (pre-signup)
router.post("/send-verification", async (req, res) => {
  try {
    const { email, name } = req.body as { email: string; name?: string };
    if (!email) { res.status(400).json({ error: "Email required." }); return; }
    const key = email.toLowerCase().trim();
    const firstName = (name ?? "Trader").split(" ")[0];

    const existing = await db.select().from(users).where(eq(users.email, key));
    if (existing.length > 0) { res.status(409).json({ error: "An account with this email already exists." }); return; }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expires = Date.now() + 10 * 60 * 1000; // 10 minutes
    verificationCodes.set(key, { code, expires });

    const resend = getResend();
    if (resend) {
      await resend.emails.send({
        from: FROM_EMAIL,
        to: key,
        subject: `Welcome to Tradiverse.X, ${firstName} — verify your email`,
        html: `
<!DOCTYPE html>
<html>
<body style="margin:0;padding:0;background:#0a0a0a;font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#0a0a0a;padding:40px 16px;">
  <tr><td align="center">
    <table width="100%" style="max-width:520px;background:#111;border-radius:20px;border:1px solid #222;overflow:hidden;">

      <!-- Header -->
      <tr><td style="background:#000;padding:32px 40px;text-align:center;border-bottom:1px solid #1a1a1a;">
        <img src="${APP_URL}/logo-full-v3.png" alt="Tradiverse.X" style="height:320px;max-width:600px;" />
      </td></tr>

      <!-- Body -->
      <tr><td style="padding:40px 40px 32px;">
        <h1 style="margin:0 0 8px;font-size:26px;font-weight:800;color:#fff;line-height:1.2;">
          Welcome, ${firstName}. 🎯
        </h1>
        <p style="margin:0 0 24px;font-size:15px;color:#888;line-height:1.7;">
          You just made a great decision. Tradiverse.X is built for traders who are serious about learning the right way — no noise, no confusion, just a clear path from the basics all the way to advanced Smart Money concepts.
        </p>

        <!-- Highlights -->
        <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
          <tr><td style="padding:10px 14px;background:#181818;border-radius:10px;margin-bottom:8px;border-left:3px solid #C4912A;">
            <p style="margin:0;font-size:14px;color:#ddd;font-weight:600;">📈 18 structured lessons</p>
            <p style="margin:4px 0 0;font-size:13px;color:#666;">From candlestick basics to Order Blocks and Fair Value Gaps</p>
          </td></tr>
          <tr><td style="padding:6px 0;"></td></tr>
          <tr><td style="padding:10px 14px;background:#181818;border-radius:10px;border-left:3px solid #C4912A;">
            <p style="margin:0;font-size:14px;color:#ddd;font-weight:600;">🧠 Quizzes after every lesson</p>
            <p style="margin:4px 0 0;font-size:13px;color:#666;">Reinforce what you learn before moving on</p>
          </td></tr>
          <tr><td style="padding:6px 0;"></td></tr>
          <tr><td style="padding:10px 14px;background:#181818;border-radius:10px;border-left:3px solid #C4912A;">
            <p style="margin:0;font-size:14px;color:#ddd;font-weight:600;">📊 Live market prices & daily news</p>
            <p style="margin:4px 0 0;font-size:13px;color:#666;">Stay in tune with the market every single day</p>
          </td></tr>
          <tr><td style="padding:6px 0;"></td></tr>
          <tr><td style="padding:10px 14px;background:#181818;border-radius:10px;border-left:3px solid #C4912A;">
            <p style="margin:0;font-size:14px;color:#ddd;font-weight:600;">🗓 Trading journal & analytics</p>
            <p style="margin:4px 0 0;font-size:13px;color:#666;">Track your trades and spot patterns in your performance</p>
          </td></tr>
        </table>

        <!-- Divider -->
        <hr style="border:none;border-top:1px solid #222;margin:0 0 28px;" />

        <!-- Verification section -->
        <p style="margin:0 0 6px;font-size:14px;color:#bbb;font-weight:600;">Your verification code</p>
        <p style="margin:0 0 16px;font-size:13px;color:#666;line-height:1.6;">
          Enter this code back on the Tradiverse.X signup page to activate your account. It expires in <strong style="color:#C4912A;">10 minutes</strong>.
        </p>
        <div style="background:#0a0a0a;border:1px solid #2a2a2a;border-radius:14px;padding:24px;text-align:center;margin-bottom:28px;">
          <span style="font-size:44px;font-weight:900;letter-spacing:0.2em;color:#C4912A;font-family:monospace;">${code}</span>
        </div>

        <!-- CTA button -->
        <div style="text-align:center;margin-bottom:28px;">
          <a href="${APP_URL}" style="display:inline-block;background:linear-gradient(135deg,#e8b84b,#C4912A);color:#000;font-weight:800;font-size:15px;padding:14px 32px;border-radius:12px;text-decoration:none;">
            Open Tradiverse.X →
          </a>
        </div>

        <p style="margin:0;font-size:14px;color:#555;line-height:1.7;">
          Questions? Reply to this email or reach us at <a href="mailto:support@tradiversehq.com" style="color:#C4912A;text-decoration:none;">support@tradiversehq.com</a>
        </p>
      </td></tr>

      <!-- Footer -->
      <tr><td style="background:#0d0d0d;padding:20px 40px;border-top:1px solid #1a1a1a;text-align:center;">
        <p style="margin:0 0 6px;font-size:11px;color:#444;line-height:1.6;">
          You're receiving this because you signed up for Tradiverse.X at <a href="${APP_URL}" style="color:#555;text-decoration:none;">tradiversehq.com</a>.
        </p>
        <p style="margin:0;font-size:11px;color:#333;line-height:1.6;">
          <a href="mailto:support@tradiversehq.com?subject=Unsubscribe" style="color:#444;text-decoration:underline;">Unsubscribe</a>
          &nbsp;·&nbsp; © 2026 Tradiverse.X
        </p>
      </td></tr>

    </table>
  </td></tr>
</table>
</body>
</html>
        `,
      });
    }

    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "Server error sending verification code." });
  }
});

// Verify code + create account in one step
router.post("/verify-and-signup", async (req, res) => {
  try {
    const { email, code, password, name } = req.body as { email: string; code: string; password: string; name: string };
    if (!email || !code || !password || !name) { res.status(400).json({ error: "All fields required." }); return; }
    if (password.length < 6) { res.status(400).json({ error: "Password must be at least 6 characters." }); return; }

    const key = email.toLowerCase().trim();

    const record = verificationCodes.get(key);
    if (!record) { res.status(400).json({ error: "No verification code found. Please go back and request a new code." }); return; }
    if (Date.now() > record.expires) {
      verificationCodes.delete(key);
      res.status(400).json({ error: "Code expired. Please go back and request a new one." }); return;
    }
    if (record.code !== code.trim()) { res.status(400).json({ error: "Incorrect code. Please try again." }); return; }

    verificationCodes.delete(key);

    const existing = await db.select().from(users).where(eq(users.email, key));
    if (existing.length > 0) { res.status(409).json({ error: "An account with this email already exists." }); return; }

    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

    let refCode: string | null = null;
    let attempts = 0;
    while (!refCode && attempts < 10) {
      const candidate = generateReferralCode();
      const ex = await db.select({ email: users.email }).from(users).where(eq(users.referralCode, candidate));
      if (ex.length === 0) refCode = candidate;
      attempts++;
    }

    const [user] = await db.insert(users).values({
      email: key, name, password: hashedPassword,
      isPremium: false, hasProTools: false, googleId: null, picture: null, referralCode: refCode,
    }).returning();

    res.status(201).json(toUserResponse(user));
  } catch {
    res.status(500).json({ error: "Server error during account creation." });
  }
});

// Redeem a referral code — called after a new user signs up
router.post("/referral/redeem", async (req, res) => {
  try {
    const { newUserEmail, referralCode } = req.body as { newUserEmail: string; referralCode: string };
    if (!newUserEmail || !referralCode) { res.status(400).json({ error: "newUserEmail and referralCode are required." }); return; }

    const key = newUserEmail.toLowerCase().trim();
    const code = referralCode.trim().toUpperCase();

    // Find referrer by code (not same as new user)
    const [referrer] = await db.select().from(users).where(eq(users.referralCode, code));
    if (!referrer) { res.status(404).json({ error: "Invalid referral code." }); return; }
    if (referrer.email === key) { res.status(400).json({ error: "Cannot refer yourself." }); return; }

    // Don't reward if user was already referred
    const [newUser] = await db.select().from(users).where(eq(users.email, key));
    if (newUser?.referredBy) { res.status(400).json({ error: "Referral already applied." }); return; }

    // Count how many referrals the referrer already has
    const existingReferrals = await db.select({ email: users.email }).from(users).where(eq(users.referredBy, code));
    const currentCount = existingReferrals.length;

    // Max 2 referrals — no stacking, 24 hours awarded only when 2nd referral is made
    if (currentCount >= 2) {
      // Reward already reached — mark the referral but don't grant more premium
      await db.update(users).set({ referredBy: code }).where(eq(users.email, key));
      res.json({ ok: true, referrerName: referrer.name });
      return;
    }

    // Mark new user's referredBy
    await db.update(users).set({ referredBy: code }).where(eq(users.email, key));

    // If this is the 2nd referral, grant exactly 24 hours of premium (no stacking)
    if (currentCount + 1 >= 2) {
      const now = new Date();
      const newExpiry = new Date(now.getTime() + 24 * 60 * 60 * 1000);
      await db.update(users).set({ premiumExpiresAt: newExpiry }).where(eq(users.email, referrer.email));
    }

    res.json({ ok: true, referrerName: referrer.name });
  } catch {
    res.status(500).json({ error: "Server error." });
  }
});

// ─── Admin routes ─────────────────────────────────────────────────────────────
const ADMIN_EMAIL = "shemar.anglin@gmail.com";

function checkAdmin(adminEmail: unknown): boolean {
  return typeof adminEmail === "string" && adminEmail.toLowerCase().trim() === ADMIN_EMAIL;
}

router.get("/admin/users", async (req, res) => {
  if (!checkAdmin(req.query.adminEmail)) { res.status(403).json({ error: "Forbidden." }); return; }
  try {
    const allUsers = await db.select({
      email: users.email,
      name: users.name,
      isPremium: users.isPremium,
      hasProTools: users.hasProTools,
      premiumExpiresAt: users.premiumExpiresAt,
      createdAt: users.createdAt,
    }).from(users).orderBy(users.createdAt);
    res.json(allUsers.map(u => ({
      ...u,
      isPremium: isEffectivelyPremium(u),
      createdAt: u.createdAt?.toISOString() ?? null,
      premiumExpiresAt: u.premiumExpiresAt?.toISOString() ?? null,
    })).reverse());
  } catch { res.status(500).json({ error: "Server error." }); }
});

router.get("/admin/user/:email", async (req, res) => {
  if (!checkAdmin(req.query.adminEmail)) { res.status(403).json({ error: "Forbidden." }); return; }
  try {
    const key = decodeURIComponent(req.params.email).toLowerCase().trim();
    const [user] = await db.select({
      email: users.email,
      name: users.name,
      isPremium: users.isPremium,
      hasProTools: users.hasProTools,
    }).from(users).where(eq(users.email, key));
    if (!user) { res.status(404).json({ error: "User not found." }); return; }
    res.json(user);
  } catch { res.status(500).json({ error: "Server error." }); }
});

router.post("/admin/grant", async (req, res) => {
  const { adminEmail, targetEmail, type } = req.body as { adminEmail: string; targetEmail: string; type: "premium" | "protools" | "both" };
  if (!checkAdmin(adminEmail)) { res.status(403).json({ error: "Forbidden." }); return; }
  if (!targetEmail) { res.status(400).json({ error: "targetEmail required." }); return; }
  try {
    const key = targetEmail.toLowerCase().trim();
    const [existing] = await db.select().from(users).where(eq(users.email, key));
    if (!existing) { res.status(404).json({ error: "User not found." }); return; }
    if (type === "premium" || type === "both") await db.update(users).set({ isPremium: true, premiumExpiresAt: null }).where(eq(users.email, key));
    if (type === "protools" || type === "both") await db.update(users).set({ hasProTools: true }).where(eq(users.email, key));
    const [updated] = await db.select({ email: users.email, name: users.name, isPremium: users.isPremium, hasProTools: users.hasProTools, premiumExpiresAt: users.premiumExpiresAt }).from(users).where(eq(users.email, key));
    res.json({ ...updated, isPremium: updated.isPremium || (updated.premiumExpiresAt ? new Date(updated.premiumExpiresAt) > new Date() : false) });
  } catch { res.status(500).json({ error: "Server error." }); }
});

// Grant a timed 24-hour premium trial
router.post("/admin/grant-trial", async (req, res) => {
  const { adminEmail, targetEmail } = req.body as { adminEmail: string; targetEmail: string };
  if (!checkAdmin(adminEmail)) { res.status(403).json({ error: "Forbidden." }); return; }
  if (!targetEmail) { res.status(400).json({ error: "targetEmail required." }); return; }
  try {
    const key = targetEmail.toLowerCase().trim();
    const [existing] = await db.select().from(users).where(eq(users.email, key));
    if (!existing) { res.status(404).json({ error: "User not found." }); return; }
    const expiry = new Date(Date.now() + 24 * 60 * 60 * 1000);
    await db.update(users).set({ premiumExpiresAt: expiry }).where(eq(users.email, key));
    const [updated] = await db.select({ email: users.email, name: users.name, isPremium: users.isPremium, hasProTools: users.hasProTools, premiumExpiresAt: users.premiumExpiresAt }).from(users).where(eq(users.email, key));
    res.json({ ...updated, isPremium: true, premiumExpiresAt: expiry });
  } catch { res.status(500).json({ error: "Server error." }); }
});

router.post("/admin/revoke", async (req, res) => {
  const { adminEmail, targetEmail, type } = req.body as { adminEmail: string; targetEmail: string; type: "premium" | "protools" | "both" };
  if (!checkAdmin(adminEmail)) { res.status(403).json({ error: "Forbidden." }); return; }
  if (!targetEmail) { res.status(400).json({ error: "targetEmail required." }); return; }
  try {
    const key = targetEmail.toLowerCase().trim();
    const [existing] = await db.select().from(users).where(eq(users.email, key));
    if (!existing) { res.status(404).json({ error: "User not found." }); return; }
    if (type === "premium" || type === "both") await db.update(users).set({ isPremium: false }).where(eq(users.email, key));
    if (type === "protools" || type === "both") await db.update(users).set({ hasProTools: false }).where(eq(users.email, key));
    const [updated] = await db.select({ email: users.email, name: users.name, isPremium: users.isPremium, hasProTools: users.hasProTools }).from(users).where(eq(users.email, key));
    res.json(updated);
  } catch { res.status(500).json({ error: "Server error." }); }
});

export default router;
