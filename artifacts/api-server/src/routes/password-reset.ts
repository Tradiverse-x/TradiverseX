import { Router } from "express";
import { db, users, passwordResetTokens } from "@workspace/db";
import { eq, lt } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { Resend } from "resend";
import crypto from "crypto";

const router = Router();
const SALT_ROUNDS = 12;
const TOKEN_EXPIRY_HOURS = 1;

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

const FROM_EMAIL = process.env.FROM_EMAIL || "noreply@tradiverse.x";
const APP_URL = process.env.APP_URL || "https://tradiverse.replit.app";

router.post("/request", async (req, res) => {
  try {
    const { email } = req.body as { email: string };
    if (!email) { res.status(400).json({ error: "Email required." }); return; }

    const key = email.toLowerCase().trim();
    const [user] = await db.select().from(users).where(eq(users.email, key));

    // Always return success to prevent email enumeration
    if (!user || user.googleId) {
      res.json({ ok: true });
      return;
    }

    // Clean up any existing tokens for this email
    await db.delete(passwordResetTokens).where(eq(passwordResetTokens.email, key));

    // Generate a secure random token
    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + TOKEN_EXPIRY_HOURS * 60 * 60 * 1000);

    await db.insert(passwordResetTokens).values({ token, email: key, expiresAt });

    const resetLink = `${APP_URL}/reset-password?token=${token}`;
    const resend = getResend();

    if (resend) {
      await resend.emails.send({
        from: FROM_EMAIL,
        to: key,
        subject: "Reset your Tradiverse.X password",
        html: `
          <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px;">
            <img src="${APP_URL}/logo-full-v3.png" alt="Tradiverse.X" style="height:40px;margin-bottom:24px;" />
            <h2 style="font-size:22px;font-weight:800;color:#111;margin-bottom:8px;">Reset your password</h2>
            <p style="color:#555;font-size:14px;margin-bottom:24px;line-height:1.6;">
              We received a request to reset your Tradiverse.X password. Click the button below to set a new one.
              This link expires in <strong>1 hour</strong>.
            </p>
            <a href="${resetLink}"
               style="display:inline-block;background:#C4912A;color:#fff;font-weight:700;font-size:15px;padding:14px 28px;border-radius:12px;text-decoration:none;margin-bottom:24px;">
              Reset Password
            </a>
            <p style="color:#aaa;font-size:12px;line-height:1.5;">
              If you didn't request this, you can safely ignore this email — your password won't change.<br/>
              Need help? Email us at <a href="mailto:support@tradiversehq.com" style="color:#C4912A;">support@tradiversehq.com</a>
            </p>
          </div>
        `,
      });
    }

    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "Server error." });
  }
});

router.post("/reset", async (req, res) => {
  try {
    const { token, newPassword } = req.body as { token: string; newPassword: string };
    if (!token || !newPassword) { res.status(400).json({ error: "Token and password required." }); return; }
    if (newPassword.length < 6) { res.status(400).json({ error: "Password must be at least 6 characters." }); return; }

    const [record] = await db.select().from(passwordResetTokens).where(eq(passwordResetTokens.token, token));
    if (!record) { res.status(400).json({ error: "Invalid or expired reset link." }); return; }
    if (record.expiresAt < new Date()) {
      await db.delete(passwordResetTokens).where(eq(passwordResetTokens.token, token));
      res.status(400).json({ error: "This reset link has expired. Please request a new one." }); return;
    }

    const hashed = await bcrypt.hash(newPassword, SALT_ROUNDS);
    await db.update(users).set({ password: hashed }).where(eq(users.email, record.email));
    await db.delete(passwordResetTokens).where(eq(passwordResetTokens.token, token));

    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "Server error." });
  }
});

export default router;
