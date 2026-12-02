import { ShieldCheck } from "lucide-react";

export default function AuthLayout ({ children } : {children: React.ReactNode }) {

  

  return (
    <main className="flex min-h-dvh items-center justify-center bg-zinc-50 px-4 py-8">
      <div className="w-full max-w-sm space-y-6">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-md bg-zinc-900 text-white">
            <ShieldCheck size={20} />
          </div>
          <span className="text-xl font-semibold tracking-tight">VaultKey</span>
        </div>

        {children}

      </div>
    </main>
  );

}
