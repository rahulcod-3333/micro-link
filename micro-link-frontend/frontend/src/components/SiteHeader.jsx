
import Link from "next/link";

export default function SiteHeader() {
  return (
    <nav className="absolute top-0 w-full z-50 bg-white border-b border-slate-100">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6d28d9] text-white transition-transform group-hover:scale-105">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14.5v-9l6 4.5-6 4.5z" />
            </svg>
          </div>
          <span className="text-xl font-bold font-display tracking-tight text-slate-900">
            micro-link
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <Link href="/feed" className="hover:text-[#6d28d9] transition">
            Feed
          </Link>
          <a href="#" className="hover:text-[#6d28d9] transition">
            Community
          </a>
          <a href="#" className="hover:text-[#6d28d9] transition">
            For Creators
          </a>
        </div>

        <Link
          href="/login"
          className="rounded-full bg-[#6d28d9] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#4c1d95] shadow-lg shadow-purple-500/30"
        >
          Sign in
        </Link>
      </div>
    </nav>
  );
}
