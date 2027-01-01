"use client";
export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="flex flex-col items-center px-4 pb-20 pt-36 text-center gap-4">
      <h1 className="text-2xl font-bold">Something went wrong</h1>
      <p className="text-gray-400 max-w-md">
        The backend (Appwrite) may be temporarily unavailable. Please try again in a bit.
      </p>
      <button onClick={reset} className="rounded-lg bg-orange-500 px-5 py-2 font-medium text-white">
        Try again
      </button>
    </div>
  );
}
