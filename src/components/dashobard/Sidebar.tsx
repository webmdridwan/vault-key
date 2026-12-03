"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ShieldCheck,
  KeyRound,
  LayoutDashboard,
  FileText,
  Shield,
  CirclePlus,
  Menu,
  X,
} from "lucide-react";

const navLinks = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Accounts", href: "/accounts", icon: KeyRound },
  { name: "Documents", href: "/documents", icon: FileText },
  { name: "Security", href: "/security", icon: Shield },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Mobile Header */}
      <header className="fixed inset-x-0 top-0 z-30 flex h-14 items-center justify-between border-b border-zinc-200 bg-white px-4 md:hidden">
        <div className="flex items-center gap-2 font-semibold">
          <ShieldCheck size={22} />
          VaultKey
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle sidebar"
          aria-expanded={isOpen}
          className="cursor-pointer rounded-md border border-zinc-200 p-2"
        >
          {isOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </header>

      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-30 bg-black/30 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex h-dvh w-60 shrink-0 flex-col border-r border-zinc-200 bg-zinc-50 transition-transform duration-300 md:sticky md:top-0 md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-16 items-center gap-3 border-b border-zinc-200 px-4">
          <div className="flex size-9 items-center justify-center rounded-lg bg-zinc-900 text-white">
            <ShieldCheck size={20} />
          </div>

          <div>
            <h1 className="text-sm font-semibold">VaultKey</h1>
            <p className="text-xs text-zinc-500">Personal Vault</p>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close sidebar"
            className="ml-auto cursor-pointer md:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          <p className="px-3 py-2 text-xs font-medium text-zinc-500">
            Workspace
          </p>

          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors ${
                pathname === item.href ||
                pathname.startsWith(item.href + "/")
                  ? "bg-zinc-200 font-medium text-zinc-950"
                  : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950"
              }`}
            >
              <item.icon size={17} />
              {item.name}
            </Link>
          ))}

          {/* Actions */}
          <p className="px-3 pb-2 pt-6 text-xs font-medium text-zinc-500">
            Actions
          </p>

          <Link
            href="/accounts/new"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-zinc-600 hover:bg-zinc-100"
          >
            <CirclePlus size={17} />
            Add Account
          </Link>
        </nav>

        {/* Profile */}
        <div className="border-t border-zinc-200 p-3">
          <div className="flex items-center gap-3 rounded-lg p-2 hover:bg-zinc-100">
            <div className="flex size-9 items-center justify-center rounded-lg bg-zinc-200 text-xs font-semibold">
              AM
            </div>

            <div>
              <p className="text-sm font-medium">Alex Morgan</p>
              <p className="text-xs text-zinc-500">Personal account</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}