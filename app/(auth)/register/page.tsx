"use client";

import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterForm() {

  const router = useRouter()

  const [showPassword, setShowPassword] = useState(false)

  const handlerPassword = () => {
    setShowPassword((prev) => !prev)
  }

  const handlerForm = () => {
    router.push("/dashboard")
  }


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
      <form onClick={handlerForm} className="space-y-5" onSubmit={(e) => e.preventDefault()}>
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
              type="password"
              placeholder="Enter password"
              className="h-10 w-full rounded-md border border-zinc-200 bg-white px-3 pr-10 text-sm outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200"
              required
            />

            <button
            onClick={handlerPassword}
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-zinc-500 hover:text-zinc-900"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>

       

        {/* Register Button */}
        <button
          type="submit"
          className="h-10 w-full cursor-pointer rounded-md bg-zinc-900 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Create account
        </button>


      </form>

      
        {/* Login Link */}
        <div className="pt-5">
          <p className="text-center text-sm text-zinc-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-zinc-900 underline underline-offset-4"
          >
            Login
          </Link>
        </p>
        </div>


    </div>
  );
}
