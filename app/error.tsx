"use client";

import Link from "next/link";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function ErrorPage( {reset,}: { reset: () => void; }) {


  return (
    <main className="flex min-h-dvh items-center justify-center bg-zinc-50 px-4">
      <div className="max-w-sm space-y-5 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-xl border border-zinc-200 bg-white">
          <AlertCircle size={30} className="text-red-500" />
        </div>

        <h1 className="text-2xl font-semibold tracking-tight">
          Something went wrong
        </h1>

        <p className="text-sm text-zinc-500">
          An unexpected error occurred. Please try again.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => reset()}
            className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-sm text-white hover:bg-zinc-800"
          >
            <RefreshCw size={16} />
            Try again
          </button>

          <Link
            href="/"
            className="rounded-md border border-zinc-200 bg-white px-4 py-2.5 text-sm hover:bg-zinc-100"
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}