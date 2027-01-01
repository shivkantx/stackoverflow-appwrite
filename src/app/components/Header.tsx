"use client";
import React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { IconHome, IconPlus, IconWorldQuestion } from "@tabler/icons-react";
import { useAuthStore } from "@/store/Auth";
import slugify from "@/utils/slugify";

export default function Header() {
  const { user, session, logout, hydrated, verifySession } = useAuthStore();
  const [loggingOut, setLoggingOut] = React.useState(false);
  const verified = React.useRef(false);
  React.useEffect(() => { if (hydrated && session && !verified.current) { verified.current = true; verifySession(); } }, [hydrated, session, verifySession]);
  const pathname = usePathname();
  const router = useRouter();
  const loggedIn = Boolean(session && user);
  const initials = user?.name?.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const iconBtn = (active: boolean) =>
    `shrink-0 rounded-full p-2 transition-colors ${active ? "bg-white/15 text-orange-400" : "text-neutral-200 hover:bg-white/10"}`;
  const handleLogout = async () => {
    setLoggingOut(true);
    try { await logout(); } finally {
      setLoggingOut(false);
      if (pathname.startsWith("/questions/ask") || pathname.includes("/edit")) router.push("/");
      router.refresh();
    }
  };
  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-white/10 bg-zinc-950/95 shadow-lg">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
        <Link href="/" className="flex shrink-0 items-center gap-2 text-lg font-extrabold tracking-tight sm:text-xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-orange-500 to-pink-600 text-sm text-white">S</span>
          <span className="bg-gradient-to-r from-orange-400 to-pink-500 bg-clip-text text-transparent">StackFlow</span>
        </Link>
        <nav className="flex min-w-0 items-center gap-1 sm:gap-2" aria-label="Main">
          <Link href="/" aria-label="Home" title="Home" className={iconBtn(pathname === "/")}><IconHome className="h-5 w-5" /></Link>
          <Link href="/questions" aria-label="Questions" title="Questions" className={iconBtn(pathname.startsWith("/questions"))}><IconWorldQuestion className="h-5 w-5" /></Link>
          <Link href="/questions/ask" aria-label="Ask a question" title="Ask a question" className="shrink-0 rounded-full bg-orange-500 p-2 text-white transition-colors hover:bg-orange-600"><IconPlus className="h-5 w-5" /></Link>
          <span key={loggedIn ? "in" : "out"} className="animate-fade-in flex items-center gap-1 sm:gap-2">{!hydrated ? (
            <span className="h-9 w-24 shrink-0" aria-hidden />
          ) : loggedIn ? (
            <>
              <Link href={`/users/${user!.$id}/${slugify(user!.name)}`} className="flex min-w-0 items-center gap-2 rounded-full border border-white/15 py-1 pl-1 pr-2.5 hover:bg-white/10" title="Your profile">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-blue-600 text-[11px] font-bold text-white">{initials}</span>
                <span className="hidden max-w-24 truncate text-sm font-medium text-white min-[420px]:block">{user!.name.split(" ")[0]}</span>
              </Link>
              <button onClick={handleLogout} disabled={loggingOut} className="shrink-0 rounded-full border border-white/20 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-white/10 disabled:opacity-60 sm:px-4">{loggingOut ? "…" : "Logout"}</button>
            </>
          ) : (
            <>
              <Link href="/login" className="shrink-0 rounded-full px-3 py-1.5 text-sm font-medium text-white hover:bg-white/10 sm:px-4">Login</Link>
              <Link href="/register" className="shrink-0 rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-black hover:bg-neutral-200 sm:px-4">Signup</Link>
            </>
          )}</span>
        </nav>
      </div>
    </header>
  );
}
