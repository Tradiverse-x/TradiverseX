export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Legal</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Privacy Policy</h1>
      <p className="text-neutral-400 text-sm mb-8">Last updated: January 2026</p>

      <div className="space-y-7">
        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Information We Collect</h2>
          <ul className="space-y-2 text-[13px] text-neutral-600 leading-relaxed">
            <li className="flex items-start gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-400 flex-shrink-0" />Email address — used for account creation and login</li>
            <li className="flex items-start gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-400 flex-shrink-0" />Usage data — used to improve the platform experience</li>
          </ul>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">How We Use Your Information</h2>
          <ul className="space-y-2 text-[13px] text-neutral-600 leading-relaxed">
            <li className="flex items-start gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-400 flex-shrink-0" />To provide access to the platform</li>
            <li className="flex items-start gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-400 flex-shrink-0" />To improve the learning experience</li>
            <li className="flex items-start gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-400 flex-shrink-0" />To communicate important updates</li>
          </ul>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Data Protection</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">We do not sell or share your personal data with third parties.</p>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Payments</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">All payments are securely processed through Stripe. We do not store your payment details.</p>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Contact</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">
            For any privacy concerns, email us at{" "}
            <a href="mailto:tradiverse.x@gmail.com" className="font-medium text-neutral-900 hover:underline">tradiverse.x@gmail.com</a>
          </p>
        </section>
      </div>
    </div>
  );
}
