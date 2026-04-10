export default function TermsOfServicePage() {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Legal</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Terms of Service</h1>
      <p className="text-neutral-400 text-sm mb-8">Last updated: April 2026</p>

      <div className="space-y-7">
        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Usage</h2>
          <ul className="space-y-2 text-[13px] text-neutral-600 leading-relaxed">
            <li className="flex items-start gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-400 flex-shrink-0" />This platform is for educational purposes only</li>
            <li className="flex items-start gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-400 flex-shrink-0" />Content does not constitute financial advice</li>
            <li className="flex items-start gap-2"><span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-400 flex-shrink-0" />Users are solely responsible for their own trading decisions</li>
          </ul>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Accounts</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">You are responsible for maintaining the security of your login credentials. Do not share your account.</p>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Payments</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">Subscription and one-time purchases are non-refundable unless required by applicable law. See our Refund Policy for details.</p>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Liability</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">Tradiverse.X is not responsible for any financial losses incurred through trading decisions made by users of this platform.</p>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Contact</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">
            Questions about these terms?{" "}
            <a href="mailto:support@tradiversehq.com" className="font-medium text-neutral-900 hover:underline">support@tradiversehq.com</a>
          </p>
        </section>
      </div>
    </div>
  );
}
