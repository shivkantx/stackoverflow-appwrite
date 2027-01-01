"use client";
import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/store/Auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
function LoginForm() {
  const { login, logout } = useAuthStore();
  const router = useRouter();
  const [safeNext, setSafeNext] = React.useState("/questions");
  React.useEffect(() => {
    const next = new URLSearchParams(window.location.search).get("next");
    if (next && next.startsWith("/") && !next.startsWith("//")) setSafeNext(next);
  }, []);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState("");
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const email = fd.get("email")?.toString().trim() || "";
    const password = fd.get("password")?.toString() || "";
    if (!email || !password) { setError("Please fill out all fields."); return; }
    setIsLoading(true); setError("");
    try {
      await logout().catch(() => {});
      const res = await login(email, password);
      if (res.error) setError(res.error.message);
      else { router.push(safeNext); router.refresh(); }
    } catch (err: any) { setError(err?.message || "Something went wrong. Please try again."); }
    finally { setIsLoading(false); }
  };
  return (
    <div className="w-full rounded-3xl border border-white/12 bg-zinc-950/90 p-6 shadow-2xl shadow-orange-500/5 sm:p-8">
      <h2 className="text-2xl font-extrabold tracking-tight text-white">Welcome back</h2>
      <p className="mt-2 text-sm text-neutral-400">Login to StackFlow to ask, answer and vote. New here?{" "}
        <Link href={`/register?next=${encodeURIComponent(safeNext)}`} className="font-semibold text-orange-400 hover:underline">Create an account</Link></p>
      {error && <p role="alert" className="mt-5 break-words rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-sm text-red-300">{error}</p>}
      <form className="mt-6 w-full min-w-0 space-y-4" onSubmit={handleSubmit}>
        <div className="space-y-2"><Label htmlFor="email">Email Address</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className="bg-zinc-900 text-white placeholder:text-neutral-500" /></div>
        <div className="space-y-2"><Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" autoComplete="current-password" required placeholder="••••••••" className="bg-zinc-900 text-white placeholder:text-neutral-500" /></div>
        <button type="submit" disabled={isLoading} className="h-11 w-full rounded-xl bg-gradient-to-r from-orange-500 to-pink-600 font-semibold text-white transition hover:opacity-90 disabled:opacity-60">
          {isLoading ? "Logging in…" : "Log in →"}</button>
      </form>
      <p className="mt-5 text-center text-xs text-neutral-500">Just browsing? <Link href="/questions" className="text-orange-400 hover:underline">Explore questions without logging in</Link></p>
    </div>
  );
}
export default function Login() { return <LoginForm />; }
