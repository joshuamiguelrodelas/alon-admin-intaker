"use client"

import { useState } from "react"
import { Shield } from "lucide-react"
import Image from "next/image"

interface LoginScreenProps {
  onLogin: () => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [email, setEmail] = useState("m.santos@pmha-davao.org")
  const [password, setPassword] = useState("password")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onLogin()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#08111F] via-[#0D2D5A] to-[#005A7A]">
      <div className="bg-white rounded-3xl p-12 w-full max-w-md shadow-2xl">
        {/* Brand */}
        <div className="flex flex-col items-center mb-6">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Official%20Logo%20Text-fgcazGUdLXMVc9Ce9XETMPAPHoNuTg.png"
            alt="ALON"
            width={220}
            height={70}
            className="w-52 h-auto object-contain -mb-7"
          />
          <div className="text-sm text-[var(--text-secondary)] font-semibold text-center">
            Affective Longitudinal Observation Network
          </div>
        </div>

        {/* Role Badge */}
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#006D94] to-[var(--alon-teal)] text-white text-xs font-extrabold uppercase tracking-wider px-4 py-1.5 rounded-full mb-6">
          <Shield className="w-3 h-3" />
          Intake Coordinator Portal
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-2">
              Institutional Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@pmha-davao.org"
              className="w-full border-2 border-[var(--border)] rounded-lg px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-blue)] transition-colors bg-white"
            />
          </div>
          
          <div>
            <label className="block text-xs font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full border-2 border-[var(--border)] rounded-lg px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-blue)] transition-colors bg-white"
            />
          </div>

          <div className="text-right">
            <button type="button" className="text-sm font-extrabold text-[var(--alon-blue)] hover:underline">
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-[var(--alon-blue)] text-white rounded-full py-4 font-extrabold text-sm shadow-lg shadow-[var(--alon-blue)]/30 hover:shadow-[var(--alon-blue)]/40 active:scale-[0.98] transition-all"
          >
            Sign In to Portal
          </button>
        </form>

        {/* Privacy Note */}
        <div className="mt-6 p-4 bg-[var(--background)] rounded-xl flex items-start gap-3">
          <Shield className="w-4 h-4 text-[var(--alon-blue)] flex-shrink-0 mt-0.5" />
          <p className="text-xs text-[var(--text-secondary)] font-medium leading-relaxed">
            Access restricted to verified PMHA-Davao Chapter staff. All service user data is anonymized in compliance with RA 10173. No session records or journal text are visible in this portal.
          </p>
        </div>
      </div>
    </div>
  )
}
