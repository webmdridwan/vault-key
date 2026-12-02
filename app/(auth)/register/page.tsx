"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

export default function RegisterForm() {
  
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const passwordMismatch =

    confirmPassword.length > 0 && password !== confirmPassword;

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-6 text-zinc-950">
      {/* Heading */}
      <div className="mb-6 space-y-1.5">
        <h1 className="text-xl font-semibold tracking-tight">
          Create an account
        </h1>

        <p className="text-sm text-zinc-500">
          Enter your information to create an account.
        </p>
      </div>

      {/* Form */}
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        {/* Full Name */}
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium">
            Full name
          </label>

          <input
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            autoComplete="name"
            className="h-10 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200"
            required
          />
        </div>

        {/* Email */}
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>

          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            className="h-10 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200"
            required
          />
        </div>

        {/* Password */}
        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>

          <div className="relative">
            <input
              id="password"
              name="password"

              type={showPassword ? "text" : "password"}

              placeholder="Enter password"

              autoComplete="new-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}


              className="h-10 w-full rounded-md border border-zinc-200 bg-white px-3 pr-10 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200"
              required
            />

            <button

              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-zinc-500 hover:text-zinc-900"
            >
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}

            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div className="space-y-2">
          <label htmlFor="confirmPassword" className="text-sm font-medium">
            Confirm password
          </label>

          <input
            id="confirmPassword"
            name="confirmPassword"
            type={showPassword ? "text" : "password"}
            placeholder="Confirm password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            aria-invalid={passwordMismatch}
            aria-describedby={passwordMismatch ? "password-error" : undefined}
            className="h-10 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200"
            required
          />

          {passwordMismatch && (
            <p id="password-error" className="text-xs text-red-500">
              Passwords do not match.
            </p>
          )}
        </div>

        {/* Register Button */}
        <button
          type="submit"
          disabled={passwordMismatch}
          className="h-10 w-full cursor-pointer rounded-md bg-zinc-900 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Create account
        </button>

        {/* Login Link */}
        <p className="text-center text-sm text-zinc-500">
          Already have an account?{" "}
          
          <Link
            href="/login"
            className="font-medium text-zinc-900 underline underline-offset-4"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
