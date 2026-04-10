export default function PrivacyPolicyPage() {
  const bullet = "mt-1.5 w-1 h-1 rounded-full bg-neutral-400 flex-shrink-0";

  return (
    <div className="max-w-2xl mx-auto py-8">
      <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Legal</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Privacy Policy</h1>
      <p className="text-neutral-400 text-sm mb-8">Last updated: April 2026</p>

      <div className="space-y-7">

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Information We Collect</h2>
          <ul className="space-y-2 text-[13px] text-neutral-600 leading-relaxed">
            <li className="flex items-start gap-2"><span className={bullet} />Email address — used for account creation, login, and password reset</li>
            <li className="flex items-start gap-2"><span className={bullet} />Display name — shown within your account</li>
            <li className="flex items-start gap-2"><span className={bullet} />Trading journal entries — stored securely on our servers so your data is available across all devices</li>
            <li className="flex items-start gap-2"><span className={bullet} />Subscription status — whether you have a Premium or Pro Tools subscription</li>
            <li className="flex items-start gap-2"><span className={bullet} />Usage data — used to improve the platform experience</li>
          </ul>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">How We Use Your Information</h2>
          <ul className="space-y-2 text-[13px] text-neutral-600 leading-relaxed">
            <li className="flex items-start gap-2"><span className={bullet} />To provide access to the platform and your account</li>
            <li className="flex items-start gap-2"><span className={bullet} />To sync your trading journal across all your devices</li>
            <li className="flex items-start gap-2"><span className={bullet} />To send password reset emails when requested</li>
            <li className="flex items-start gap-2"><span className={bullet} />To improve the learning and trading experience</li>
            <li className="flex items-start gap-2"><span className={bullet} />To communicate important updates about the platform</li>
          </ul>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Account Security</h2>
          <ul className="space-y-2 text-[13px] text-neutral-600 leading-relaxed">
            <li className="flex items-start gap-2"><span className={bullet} />Passwords are hashed using bcrypt with a cost factor of 12 — we never store your plain-text password</li>
            <li className="flex items-start gap-2"><span className={bullet} />Password resets use time-limited secure tokens (valid for 1 hour) sent to your registered email address</li>
            <li className="flex items-start gap-2"><span className={bullet} />Expired or used reset tokens are deleted immediately</li>
          </ul>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Data Storage</h2>
          <ul className="space-y-2 text-[13px] text-neutral-600 leading-relaxed">
            <li className="flex items-start gap-2"><span className={bullet} />Account data and trading journal entries are stored in a secure PostgreSQL database</li>
            <li className="flex items-start gap-2"><span className={bullet} />Your journal data is tied to your account and accessible from any device after logging in</li>
            <li className="flex items-start gap-2"><span className={bullet} />We do not sell or share your personal data with third parties</li>
          </ul>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Payments</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">All payments are securely processed through Stripe. We do not store your payment card details — Stripe handles all billing and subscription management.</p>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Email Communications</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">We only send transactional emails (such as password reset links). We do not send marketing emails without your consent.</p>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Contact</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">
            For any privacy concerns, email us at{" "}
            <a href="mailto:support@tradiversehq.com" className="font-medium text-neutral-900 hover:underline">support@tradiversehq.com</a>
          </p>
        </section>

      </div>
    </div>
  );
}
