import Link from "next/link";
export default function NotFound(){
  return <main className="mx-auto flex min-h-dvh w-full max-w-xl flex-col items-center justify-center px-4 pt-24 text-center">
    <p className="text-6xl font-extrabold text-orange-500">404</p>
    <h1 className="mt-3 text-2xl font-bold">Page not found</h1>
    <p className="mt-2 text-neutral-400">That page doesn&apos;t exist or may have moved.</p>
    <div className="mt-6 flex gap-3"><Link href="/" className="rounded-full bg-orange-500 px-5 py-2.5 font-semibold text-white">Home</Link>
    <Link href="/questions" className="rounded-full border border-white/20 px-5 py-2.5">Questions</Link></div></main>;
}
