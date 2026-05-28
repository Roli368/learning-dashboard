"use client";
import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Database connection error:", error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white p-6">
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-red-500/20 blur-[120px]" />
      <div className="relative z-10 flex flex-col items-center max-w-md text-center rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <div className="mb-6 rounded-full bg-red-500/10 p-4">
          <svg
            className="h-8 w-8 text-red-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h2 className="mb-3 text-2xl font-bold tracking-tight">Failed to load data</h2>
        <p className="mb-8 text-white/60">
          We couldn&apos;t connect to the database. Please check your connection and try again.
        </p>
        <button
          onClick={() => reset()}
          className="rounded-xl bg-white text-black px-6 py-3 font-medium hover:bg-white/90 transition-colors"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
