"use client";
import { useAuthStore } from "@/store/Auth";
import { useRouter } from "next/navigation";
import React from "react";
export default function Layout({ children }: { children: React.ReactNode }) {
  const { session, hydrated } = useAuthStore();
  const router = useRouter();
  React.useEffect(() => {
    if (hydrated && session) {
      const next = new URLSearchParams(window.location.search).get("next");
      router.replace(next && next.startsWith("/") && !next.startsWith("//") ? next : "/");
    }
  }, [hydrated, session, router]);
  if (hydrated && session) return null;
  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center overflow-x-clip bg-[radial-gradient(ellipse_at_top,rgba(249,115,22,0.14),transparent_55%)] px-4 pb-10 pt-24">
      <div className="animate-auth-in w-full max-w-md">{children}</div>
    </div>
  );
}
