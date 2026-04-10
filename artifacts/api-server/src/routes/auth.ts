import { Router } from "express";
import { db, users } from "@workspace/db";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { Resend } from "resend";

const router = Router();
const SALT_ROUNDS = 12;
const FROM_EMAIL = process.env.FROM_EMAIL || "noreply@tradiversehq.com";
const APP_URL = process.env.APP_URL || "https://tradiversehq.com";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

// In-memory verification code store: email → { code, expires }
const verificationCodes = new Map<string, { code: string; expires: number }>();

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

    const [user] = await db.insert(users).values({
      email: key,
      name,
      password: hashedPassword,
      isPremium: false,
      hasProTools: false,
      googleId: googleId ?? null,
      picture: picture ?? null,
    }).returning();

    res.status(201).json({ email: user.email, name: user.name, isPremium: user.isPremium, hasProTools: user.hasProTools, picture: user.picture });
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

    res.json({ email: user.email, name: user.name, isPremium: user.isPremium, hasProTools: user.hasProTools, picture: user.picture ?? undefined });
  } catch (err) {
    res.status(500).json({ error: "Server error during login." });
  }
});

router.get("/user/:email", async (req, res) => {
  try {
    const key = decodeURIComponent(req.params.email).toLowerCase().trim();
    const [user] = await db.select().from(users).where(eq(users.email, key));
    if (!user) { res.status(404).json({ error: "User not found." }); return; }
    res.json({ email: user.email, name: user.name, isPremium: user.isPremium, hasProTools: user.hasProTools, picture: user.picture ?? undefined });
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
      res.json({ email: updated.email, name: updated.name, isPremium: updated.isPremium, hasProTools: updated.hasProTools, picture: updated.picture ?? undefined });
    } else {
      const [user] = await db.insert(users).values({
        email: key, name, password: "", isPremium: false, hasProTools: false, googleId, picture: picture ?? null,
      }).returning();
      res.status(201).json({ email: user.email, name: user.name, isPremium: user.isPremium, hasProTools: user.hasProTools, picture: user.picture ?? undefined });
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

// Send a 6-digit email verification code (pre-signup)
router.post("/send-verification", async (req, res) => {
  try {
    const { email } = req.body as { email: string };
    if (!email) { res.status(400).json({ error: "Email required." }); return; }
    const key = email.toLowerCase().trim();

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
        subject: "Your Tradiverse.X verification code",
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;background:#000;border-radius:16px;">
            <img src="${APP_URL}/logo-full-v3.png" alt="Tradiverse.X" style="height:48px;margin-bottom:24px;" />
            <h2 style="font-size:22px;font-weight:800;color:#fff;margin-bottom:8px;">Verify your email</h2>
            <p style="color:#888;font-size:14px;margin-bottom:24px;line-height:1.6;">
              Enter this code to finish creating your Tradiverse.X account. It expires in <strong style="color:#C4912A;">10 minutes</strong>.
            </p>
            <div style="background:#111;border:1px solid #333;border-radius:12px;padding:24px;text-align:center;margin-bottom:24px;">
              <span style="font-size:40px;font-weight:900;letter-spacing:0.18em;color:#C4912A;">${code}</span>
            </div>
            <p style="color:#555;font-size:12px;line-height:1.5;">
              If you didn't request this, you can safely ignore this email.<br/>
              Need help? <a href="mailto:support@tradiversehq.com" style="color:#C4912A;">support@tradiversehq.com</a>
            </p>
          </div>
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
    const [user] = await db.insert(users).values({
      email: key, name, password: hashedPassword,
      isPremium: false, hasProTools: false, googleId: null, picture: null,
    }).returning();

    res.status(201).json({ email: user.email, name: user.name, isPremium: user.isPremium, hasProTools: user.hasProTools });
  } catch {
    res.status(500).json({ error: "Server error during account creation." });
  }
});

export default router;
