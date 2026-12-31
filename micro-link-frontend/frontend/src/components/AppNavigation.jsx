"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { clearAuthTokens, getCurrentUser, hasToken } from "../lib/auth";
import NotificationBell from "./NotificationBell";

function NavigationLink({ href, active, children }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
        active
          ? "bg-violet-50 text-violet-700"
          : "text-slate-600 hover:bg-slate-50 hover:text-violet-700"
      }`}
    >
      {children}
    </Link>
  );
}

export default function AppNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const queryClient = useQueryClient();
  const isAppRoute = pathname === "/feed" || pathname.startsWith("/feed/") ||
    pathname === "/network" || pathname.startsWith("/network/");

  const [session, setSession] = useState({ ready: false, authenticated: false, user: null });

  useEffect(() => {
    if (!isAppRoute) {
      setSession({ ready: true, authenticated: false, user: null });
      return;
    }

    const authenticated = hasToken();
    setSession({
      ready: true,
      authenticated,
      user: authenticated ? getCurrentUser() : null,
    });
  }, [pathname, isAppRoute]);

  function handleLogout() {
    clearAuthTokens();
    queryClient.clear();
    setSession({ ready: true, authenticated: false, user: null });
    router.replace("/login");
    router.refresh();
  }

  // The landing page and login page keep their own original headers/branding.
  if (!isAppRoute || !session.ready || !session.authenticated) return null;

  const email = session.user?.email || "Your account";
  const initial = email.charAt(0).toUpperCase() || "U";

  return (
    <header className="relative z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/feed" className="flex shrink-0 items-center gap-2" aria-label="micro-link home">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-violet-700 to-fuchsia-600 text-sm font-black text-white shadow-sm">
            m
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900" style={{ fontFamily: "var(--font-display)" }}>
            micro-link
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 sm:flex">
          <NavigationLink href="/feed" active={pathname === "/feed"}>
            Feed
          </NavigationLink>
          <NavigationLink href="/network" active={pathname === "/network"}>
            Network
          </NavigationLink>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <NotificationBell />

          <div className="hidden max-w-44 items-center gap-2 md:flex" title={email}>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xs font-black text-violet-700">
              {initial}
            </span>
            <span className="truncate text-xs font-semibold text-slate-600">{email}</span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600 sm:px-4"
          >
            Sign out
          </button>
        </div>
      </div>

      <nav aria-label="Mobile navigation" className="flex gap-2 border-t border-slate-100 px-4 py-2 sm:hidden">
        <NavigationLink href="/feed" active={pathname === "/feed"}>
          Feed
        </NavigationLink>
        <NavigationLink href="/network" active={pathname === "/network"}>
          Network
        </NavigationLink>
      </nav>
    </header>
  );
}
