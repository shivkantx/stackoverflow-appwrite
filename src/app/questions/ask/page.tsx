"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ID } from "appwrite";
import { databases } from "@/models/client/config";
import { db, questionCollection } from "@/models/name";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/store/Auth";
const RTE = dynamic(() => import("@/components/RTE"), { ssr: false, loading: () => <div className="rounded-xl border border-white/10 bg-zinc-900 p-4 text-sm text-neutral-400">Loading editor…</div> });
export default function AskQuestionPage() {
  const router = useRouter();
  const { user, session, hydrated } = useAuthStore();
  const [title, setTitle] = useState(""); const [content, setContent] = useState("");
  const [tags, setTags] = useState(""); const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  useEffect(() => { if (hydrated && !(session && user)) router.replace("/login?next=/questions/ask"); }, [hydrated, session, user, router]);
  if (!hydrated || !(session && user)) return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center justify-center px-4 pt-24 text-center">
      <h1 className="text-2xl font-bold">Login to ask a question</h1>
      <p className="mt-2 text-neutral-400">Browsing questions is open to everyone. Asking needs an account.</p>
      <div className="mt-6 flex gap-3"><Link href="/login?next=/questions/ask" className="rounded-full bg-orange-500 px-5 py-2.5 font-semibold text-white">Login</Link>
      <Link href="/questions" className="rounded-full border border-white/20 px-5 py-2.5">Browse questions</Link></div>
    </main>);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) { setError("Title and body are both required."); return; }
    if (!tags.trim()) { setError("Please provide at least one tag."); return; }
    setIsSubmitting(true); setError(null);
    try {
      const q = await databases.createDocument(db, questionCollection, ID.unique(), {
        title: title.trim(), content,
        tags: tags.split(",").map(t => t.trim().toLowerCase()).filter(Boolean),
        authorId: user.$id, createdAt: new Date().toISOString(),
      });
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      router.push(`/questions/${q.$id}/${slug}`);
    } catch (err: any) { setError(err?.message || "Failed to submit question. Please try again."); }
    finally { setIsSubmitting(false); }
  };
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pb-20 pt-24 sm:pt-28">
      <h1 className="text-3xl font-extrabold tracking-tight">Ask a Question</h1>
      <p className="mt-2 text-sm text-neutral-400">Posting as <span className="font-semibold text-white">{user.name}</span>. Be specific — a clear title gets faster answers.</p>
      {error && <p role="alert" className="mt-5 break-words rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}
      <form onSubmit={handleSubmit} className="mt-6 space-y-6 rounded-3xl border border-white/10 bg-zinc-950/80 p-5 sm:p-7">
        <div><label htmlFor="title" className="mb-2 block font-semibold">Title</label>
          <Input id="title" placeholder="e.g. How do I fix hydration errors in Next.js?" value={title} onChange={e => setTitle(e.target.value)} className="bg-zinc-900 text-white" /></div>
        <div><label className="mb-2 block font-semibold">Body</label>
          <div className="overflow-x-auto rounded-xl"><RTE value={content} onChange={(v?: string) => setContent(v ?? "")} /></div></div>
        <div><label htmlFor="tags" className="mb-2 block font-semibold">Tags</label>
          <Input id="tags" placeholder="react, nextjs, appwrite" value={tags} onChange={e => setTags(e.target.value)} className="bg-zinc-900 text-white" />
          <p className="mt-1 text-sm text-neutral-500">Separate tags with commas.</p></div>
        <button type="submit" disabled={isSubmitting} className="h-11 rounded-xl bg-gradient-to-r from-orange-500 to-pink-600 px-6 font-semibold text-white hover:opacity-90 disabled:opacity-60">
          {isSubmitting ? "Posting…" : "Post Your Question"}</button>
      </form>
    </main>
  );
}
