import { Mail, MessageCircle, Clock, Shield } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto py-8">
      <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-2">Support</p>
      <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-1">Contact Us</h1>
      <p className="text-neutral-400 text-sm mb-8">We're here to help. Reach out and we'll get back to you as soon as possible.</p>

      <div className="space-y-6">

        {/* Primary contact */}
        <div className="bg-neutral-900 rounded-2xl p-6 text-white">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
              <Mail className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="font-bold text-sm">Email Support</p>
              <p className="text-neutral-400 text-xs">Best way to reach us</p>
            </div>
          </div>
          <a
            href="mailto:support@tradiversehq.com"
            className="text-white font-semibold text-sm hover:text-neutral-300 transition-colors underline underline-offset-2"
          >
            support@tradiversehq.com
          </a>
        </div>

        <div className="h-px bg-neutral-100" />

        {/* What we can help with */}
        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-4">What We Can Help With</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { icon: Shield, label: "Billing & Subscriptions", desc: "Charges, cancellations, upgrade questions" },
              { icon: MessageCircle, label: "Account Issues", desc: "Login problems, password resets, profile" },
              { icon: Clock, label: "Platform Questions", desc: "Features, lessons, quizzes, Pro Tools" },
              { icon: Mail, label: "Technical Problems", desc: "Bugs, errors, or anything not working" },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="border border-neutral-200 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-1">
                  <Icon className="w-3.5 h-3.5 text-neutral-500" />
                  <p className="text-xs font-bold text-neutral-800">{label}</p>
                </div>
                <p className="text-[11px] text-neutral-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="h-px bg-neutral-100" />

        {/* Response time */}
        <section>
          <h2 className="text-sm font-bold text-neutral-900 uppercase tracking-widest mb-3">Response Time</h2>
          <ul className="space-y-2 text-[13px] text-neutral-600 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-400 flex-shrink-0" />
              General questions are typically answered within 24–48 hours
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-400 flex-shrink-0" />
              Billing and account issues are treated as high priority
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-neutral-400 flex-shrink-0" />
              For faster answers on platform features, try the AI assistant in the bottom-right corner of the app
            </li>
          </ul>
        </section>

        <div className="h-px bg-neutral-100" />

        {/* Not a financial advisor note */}
        <p className="text-[11px] text-neutral-400 leading-relaxed">
          Tradiverse.X is an educational platform — our team cannot provide personalised financial or trading advice. For questions about the platform, lessons, or your account, we're always happy to help.
        </p>

      </div>
    </div>
  );
}
