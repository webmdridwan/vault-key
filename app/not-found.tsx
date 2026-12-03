import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";

export default function NotFound() {


    

  return (
    <main className="flex min-h-dvh items-center justify-center bg-zinc-50 px-4">
      <div className="max-w-sm space-y-5 text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-xl border border-zinc-200 bg-white">
          <ShieldAlert size={30} />
        </div>

        <h1 className="text-6xl font-bold tracking-tight">
          404
        </h1>

        <h2 className="text-xl font-semibold">
          Page not found
        </h2>

        <p className="text-sm text-zinc-500">
          The page you are looking for does not exist or has been moved.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-zinc-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
        >
          <ArrowLeft size={16} />
          Back to home
        </Link>
      </div>
    </main>
  );
}