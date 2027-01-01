"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { account } from "@/models/client/config";
import { useAuthStore } from "@/store/Auth";
import { Input } from "@/components/ui/input";
export default function EditProfilePage(){
  const { userId } = useParams(); const router = useRouter();
  const { user, session, hydrated, verifySession } = useAuthStore();
  const [name,setName]=useState(""); const [error,setError]=useState(""); const [saving,setSaving]=useState(false);
  useEffect(()=>{ if(user) setName(user.name); },[user]);
  useEffect(()=>{ if(hydrated && !(session&&user)) router.replace("/login?next=/questions"); },[hydrated,session,user,router]);
  if(!hydrated) return <p className="pt-32 text-center text-neutral-400">Loading…</p>;
  if(!(session&&user)) return <p className="pt-32 text-center text-neutral-400">Redirecting to login…</p>;
  if(user.$id!==userId) return (
    <main className="mx-auto max-w-xl px-4 pt-32 text-center"><h1 className="text-2xl font-bold">You can only edit your own profile</h1>
    <Link href={`/users/${user.$id}`} className="mt-4 inline-block text-orange-400 hover:underline">Go to your profile</Link></main>);
  const submit=async(e:React.FormEvent)=>{e.preventDefault(); if(!name.trim()){setError("Name is required.");return;}
    setSaving(true);setError("");
    try{ await account.updateName(name.trim()); await verifySession(); router.back(); }
    catch(err:any){ setError(err?.message||"Could not update profile."); } finally{setSaving(false);} };
  return <main className="mx-auto w-full max-w-xl px-4 pb-20 pt-28">
    <h1 className="text-3xl font-extrabold">Edit profile</h1>
    {error&&<p role="alert" className="mt-4 break-words rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">{error}</p>}
    <form onSubmit={submit} className="mt-6 space-y-4 rounded-3xl border border-white/10 bg-zinc-950/80 p-6">
      <div><label htmlFor="name" className="mb-2 block font-semibold">Name</label>
      <Input id="name" value={name} onChange={e=>setName(e.target.value)} className="bg-zinc-900 text-white" /></div>
      <div><label className="mb-2 block font-semibold">Email</label>
      <Input value={user.email} disabled className="bg-zinc-900 text-neutral-400" /></div>
      <button disabled={saving} className="h-11 rounded-xl bg-gradient-to-r from-orange-500 to-pink-600 px-6 font-semibold text-white disabled:opacity-60">{saving?"Saving…":"Save changes"}</button>
    </form></main>;
}
