import { Link } from "wouter";

export default function AppFooter({ dark = false }: { dark?: boolean }) {
  const textBase = dark ? "text-neutral-500" : "text-neutral-400";
  const textLink = dark ? "text-neutral-400 hover:text-neutral-200" : "text-neutral-400 hover:text-neutral-600";
  const border = dark ? "border-neutral-800" : "border-neutral-200";

  return (
    <footer className={`border-t ${border} mt-10 py-5 px-4`}>
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className={`text-[11px] ${textBase}`}>© {new Date().getFullYear()} Tradiverse.X</p>

        <div className="flex items-center flex-wrap justify-center gap-4">
          <Link href="/faq" className={`text-[11px] transition-colors ${textLink}`}>FAQ</Link>
          <Link href="/contact" className={`text-[11px] transition-colors ${textLink}`}>Contact</Link>
          <Link href="/privacy-policy" className={`text-[11px] transition-colors ${textLink}`}>Privacy Policy</Link>
          <Link href="/terms-of-service" className={`text-[11px] transition-colors ${textLink}`}>Terms of Service</Link>
          <Link href="/refund-policy" className={`text-[11px] transition-colors ${textLink}`}>Refund Policy</Link>
        </div>

      </div>
    </footer>
  );
}
