"use client";

import { useEffect, useRef, useState } from "react";
import { useNotificationsQuery } from "../hooks/useAppQueries";
import { hasToken } from "../lib/auth";
import { formatRelativeTime } from "../lib/format";

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-[1.125rem] w-[1.125rem]" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.4-1.4A2 2 0 0118 14.17V11a6 6 0 10-12 0v3.17c0 .53-.21 1.04-.59 1.41L4 17h5m6 0a3 3 0 11-6 0" />
    </svg>
  );
}

export default function NotificationBell() {
  const [mounted, setMounted] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  const notificationsQuery = useNotificationsQuery(mounted && authenticated);
  const notifications = notificationsQuery.data ?? [];
  const loading = notificationsQuery.isPending || notificationsQuery.isFetching;
  const error = notificationsQuery.error?.message || "";
  const loadNotifications = () => notificationsQuery.refetch();

  useEffect(() => {
    setMounted(true);
    setAuthenticated(hasToken());
  }, []);

  useEffect(() => {
    function handlePointerDown(event) {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (!mounted || !authenticated) return null;

  const notificationCount = notifications.length;

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={`Notifications${notificationCount ? `, ${notificationCount} items` : ""}`}
        aria-expanded={open}
        aria-haspopup="dialog"
        className={`relative flex h-9 w-9 items-center justify-center rounded-full border bg-white/80 text-slate-600 backdrop-blur-sm transition-all duration-200 ${
          open
            ? "border-violet-300 bg-violet-50 text-violet-700 shadow-sm"
            : "border-slate-200 hover:border-violet-200 hover:bg-violet-50/60 hover:text-violet-700"
        }`}
      >
        <BellIcon />
        {notificationCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[9px] font-black text-white shadow-sm">
            {notificationCount > 9 ? "9+" : notificationCount}
          </span>
        )}
      </button>

      {open && (
        <section
          role="dialog"
          aria-label="Activity inbox"
          className="absolute right-0 z-50 mt-2.5 w-[min(21rem,calc(100vw-2rem))] overflow-hidden rounded-[1.5rem] border border-white/60 bg-white shadow-2xl backdrop-blur-2xl"
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-slate-400">
                Notifications
              </p>
              <h3 className="mt-0.5 text-base font-black tracking-tight text-slate-950" style={{ fontFamily: "var(--font-display)" }}>
                Activity inbox
              </h3>
            </div>

            <div className="flex items-center gap-2">
              {notificationCount > 0 && (
                <span className="rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-bold text-orange-600">
                  {notificationCount} new
                </span>
              )}
              <button
                type="button"
                onClick={loadNotifications}
                disabled={loading}
                aria-label="Refresh notifications"
                title="Refresh notifications"
                className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-violet-700 disabled:opacity-50"
              >
                <svg className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
            </div>
          </div>

          <div className="max-h-[22rem] overflow-y-auto">
            {loading && notifications.length === 0 && (
              <div className="flex items-center gap-3 px-5 py-6 text-sm text-slate-500">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
                Loading…
              </div>
            )}

            {!loading && error && (
              <div className="px-5 py-5 text-sm leading-6 text-rose-600">
                {error}
                <button type="button" onClick={loadNotifications} className="ml-2 font-bold underline">
                  Retry
                </button>
              </div>
            )}

            {!loading && !error && notifications.length === 0 && (
              <div className="flex flex-col items-center gap-2 px-5 py-8 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100">
                  <svg className="h-5 w-5 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <p className="text-sm text-slate-500">No notifications yet.</p>
              </div>
            )}

            {notifications.map((notification, index) => (
              <article
                key={notification.id ?? `${notification.createdAt ?? "notification"}-${index}`}
                className="group border-b border-slate-50 px-5 py-4 last:border-b-0 transition-colors hover:bg-violet-50/40"
              >
                <p className="text-sm leading-6 text-slate-700">
                  {notification.message ?? notification.title ?? "You have a new activity."}
                </p>
                <p className="mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-slate-400">
                  {formatRelativeTime(notification.createdAt ?? notification.created_at)}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
