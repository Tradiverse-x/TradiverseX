import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16">
      <p className="text-[72px] font-extrabold text-neutral-900 leading-none mb-2">404</p>
      <h1 className="text-xl font-bold text-neutral-900 mb-2">Page not found</h1>
      <p className="text-sm text-neutral-400 mb-8 max-w-xs">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link
          href="/today"
          className="inline-flex items-center gap-2 bg-neutral-900 text-white font-semibold text-sm rounded-xl px-5 py-2.5 hover:bg-neutral-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <a
          href="mailto:support@tradiversehq.com"
          className="inline-flex items-center gap-2 border border-neutral-200 text-neutral-700 font-semibold text-sm rounded-xl px-5 py-2.5 hover:bg-neutral-50 transition-colors"
        >
          Contact Support
        </a>
      </div>
    </div>
  );
}
