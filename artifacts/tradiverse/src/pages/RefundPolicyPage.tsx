export default function RefundPolicyPage() {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Legal</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Refund Policy</h1>
      <p className="text-neutral-400 text-sm mb-8">Last updated: April 2026</p>

      <div className="space-y-7">
        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">All Sales Final</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">All purchases are final unless required by applicable law. We are committed to delivering full value from day one.</p>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Subscriptions</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">Monthly subscriptions can be canceled at any time. No refunds will be issued for past billing periods. Access continues until the end of the current billing cycle.</p>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">One-Time Purchases</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">Pro Tools is a one-time lifetime purchase and is non-refundable once access is granted.</p>
        </section>

        <div className="h-px bg-neutral-100" />

        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Issues or Concerns</h2>
          <p className="text-[13px] text-neutral-600 leading-relaxed">
            If you have a billing issue or concern, reach out and we'll do our best to help:{" "}
            <a href="mailto:support@tradiversehq.com" className="font-medium text-neutral-900 hover:underline">support@tradiversehq.com</a>
          </p>
        </section>
      </div>
    </div>
  );
}
