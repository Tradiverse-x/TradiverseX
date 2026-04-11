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
          Password Reset 🔐
        </h1>
        <p style="margin:0 0 28px;font-size:15px;color:#888;line-height:1.7;">
          We received a request to reset your Tradiverse.X password. Click the button below to set a new one. This link expires in <strong style="color:#C4912A;">1 hour</strong>.
        </p>

        <!-- CTA button -->
        <div style="text-align:center;margin-bottom:28px;">
          <a href="${resetLink}" style="display:inline-block;background:linear-gradient(135deg,#e8b84b,#C4912A);color:#000;font-weight:800;font-size:15px;padding:14px 32px;border-radius:12px;text-decoration:none;">
            Reset My Password →
          </a>
        </div>

        <!-- Divider -->
        <hr style="border:none;border-top:1px solid #222;margin:0 0 24px;" />

        <p style="margin:0 0 8px;font-size:13px;color:#555;line-height:1.7;">
          If you didn't request a password reset, you can safely ignore this email — your password won't change.
        </p>
        <p style="margin:0;font-size:13px;color:#555;line-height:1.7;">
          Need help? Reach us at <a href="mailto:support@tradiversehq.com" style="color:#C4912A;text-decoration:none;">support@tradiversehq.com</a>
        </p>
      </td></tr>

      <!-- Footer -->
      <tr><td style="background:#0d0d0d;padding:20px 40px;border-top:1px solid #1a1a1a;text-align:center;">
        <p style="margin:0 0 6px;font-size:11px;color:#444;line-height:1.6;">
          You're receiving this because a password reset was requested for your account at <a href="${APP_URL}" style="color:#555;text-decoration:none;">tradiversehq.com</a>.
        </p>
        <p style="margin:0;font-size:11px;color:#333;line-height:1.6;">
          © 2026 Tradiverse.X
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
