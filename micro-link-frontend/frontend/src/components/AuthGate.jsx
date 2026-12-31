"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { hasToken } from "../lib/auth";

export default function AuthGate({ children }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!hasToken()) {
      router.replace("/login");
      setChecking(false);
      return;
    }

    setAuthorized(true);
    setChecking(false);
  }, [router]);

  if (checking || !authorized) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#f4f6fb]">
        <div className="flex flex-col items-center gap-3">
          <div className="h-9 w-9 rounded-full border-2 border-[#6d28d9] border-t-transparent animate-spin" />
          <p className="text-sm font-medium text-slate-500">
            Checking your session...
          </p>
        </div>
      </main>
    );
  }

  return children;
}
