import Link from "next/link";
import HomeEffects from "./components/HomeEffects";
export default function Home() {
  return (
    <main className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-gray-950 via-gray-900 to-black px-4 pb-20 pt-24 text-white">
      <HomeEffects />
      <div className="z-10 flex flex-col items-center text-center">
        <h1 className="max-w-full text-4xl font-extrabold sm:text-5xl md:text-6xl">
          <span className="bg-gradient-to-r from-purple-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">Welcome to StackFlow</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base text-gray-300 sm:text-lg">
          A vibrant community where developers ask, answer, and grow together.
          Explore projects, learn new technologies, and join discussions built
          with <span className="font-semibold text-indigo-400">Next.js</span>,{" "}
          <span className="font-semibold text-purple-400">Appwrite</span>, and{" "}
          <span className="font-semibold text-cyan-400">Tailwind CSS</span>.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/questions" className="rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 px-8 py-4 text-lg font-medium text-white transition-transform duration-200 hover:scale-105">Explore Questions</Link>
          <Link href="/questions/ask" className="rounded-2xl border border-gray-600 px-8 py-4 text-lg font-medium text-gray-200 transition-transform duration-200 hover:scale-105 hover:bg-gray-800">Ask Question</Link>
        </div>
      </div>
      <div className="absolute bottom-4 z-10 w-full px-4 text-center">
        <p className="text-sm text-gray-400 sm:text-base">Crafted with <span className="text-red-500">❤️</span> and code by{" "}
          <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-indigo-400 bg-clip-text font-bold text-transparent">Shiv Kant</span></p>
        <p className="mt-1 text-xs text-gray-500 sm:text-sm">Powering developer communities with passion, Next.js, Appwrite &amp; Tailwind CSS.</p>
      </div>
    </main>
  );
}
