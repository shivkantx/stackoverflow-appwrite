"use client";
import React from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/store/Auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
function RegisterForm() {
  const { login, createAccount } = useAuthStore();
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
    const firstname = fd.get("firstname")?.toString().trim() || "";
    const lastname = fd.get("lastname")?.toString().trim() || "";
    const email = fd.get("email")?.toString().trim() || "";
    const password = fd.get("password")?.toString() || "";
    if (!firstname || !lastname || !email || !password) { setError("Please fill out all fields."); return; }
    if (password.length < 8) { setError("Password must be at least 8 characters."); return; }
    setIsLoading(true); setError("");
    try {
      const res = await createAccount(`${firstname} ${lastname}`, email, password);
      if (res.error) { setError(res.error.message); return; }
      const loginRes = await login(email, password);
      if (loginRes.error) setError(loginRes.error.message);
      else { router.push(safeNext); router.refresh(); }
    } catch (err: any) { setError(err?.message || "Something went wrong. Please try again."); }
    finally { setIsLoading(false); }
  };
  const inputCls = "bg-zinc-900 text-white placeholder:text-neutral-500";
  return (
    <div className="w-full rounded-3xl border border-white/12 bg-zinc-950/90 p-6 shadow-2xl shadow-orange-500/5 sm:p-8">
      <h2 className="text-2xl font-extrabold tracking-tight text-white">Create your account</h2>
      <p className="mt-2 text-sm text-neutral-400">Join StackFlow to ask and answer questions. Already have an account?{" "}
        <Link href={`/login?next=${encodeURIComponent(safeNext)}`} className="font-semibold text-orange-400 hover:underline">Login</Link></p>
      {error && <p role="alert" className="mt-5 break-words rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-sm text-red-300">{error}</p>}
      <form className="mt-6 w-full min-w-0 space-y-4" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2"><Label htmlFor="firstname">First name</Label>
            <Input id="firstname" name="firstname" autoComplete="given-name" required placeholder="Shiv" className={inputCls} /></div>
          <div className="space-y-2"><Label htmlFor="lastname">Last name</Label>
            <Input id="lastname" name="lastname" autoComplete="family-name" required placeholder="Kant" className={inputCls} /></div>
        </div>
        <div className="space-y-2"><Label htmlFor="email">Email Address</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" className={inputCls} /></div>
        <div className="space-y-2"><Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} placeholder="At least 8 characters" className={inputCls} /></div>
        <button type="submit" disabled={isLoading} className="h-11 w-full rounded-xl bg-gradient-to-r from-orange-500 to-pink-600 font-semibold text-white transition hover:opacity-90 disabled:opacity-60">
          {isLoading ? "Creating account…" : "Sign up →"}</button>
      </form>
      <p className="mt-5 text-center text-xs text-neutral-500">Just browsing? <Link href="/questions" className="text-orange-400 hover:underline">Explore questions without an account</Link></p>
    </div>
  );
}
export default function Register() { return <RegisterForm />; }
