"use client";
import { useAuthStore } from "@/store/Auth";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense } from "react";
function Inner({ children }: { children: React.ReactNode }) {
  const { session, hydrated } = useAuthStore();
  const router = useRouter(); const params = useSearchParams();
  const next = params.get("next");
  const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : "/";
  React.useEffect(() => { if (hydrated && session) router.replace(safeNext); }, [hydrated, session, router, safeNext]);
  if (!hydrated) return <div className="flex min-h-dvh w-full items-center justify-center px-4 pt-24"><div className="h-96 w-full max-w-md animate-pulse rounded-3xl border border-white/10 bg-zinc-900/70" aria-label="Loading" /></div>;
  if (session) return null;
  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center overflow-x-clip bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.14),transparent_55%)] px-4 pb-10 pt-24">
      <div className="animate-auth-in w-full max-w-md">{children}</div>
    </div>
  );
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={null}><Inner>{children}</Inner></Suspense>;
}
