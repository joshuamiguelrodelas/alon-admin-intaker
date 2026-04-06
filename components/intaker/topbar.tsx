"use client"

import { Bell } from "lucide-react"

interface TopbarProps {
  title: string
}

export function Topbar({ title }: TopbarProps) {
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
  })

  return (
    <header className="h-16 bg-white border-b border-[var(--border)] flex items-center justify-between px-6 flex-shrink-0">
      <h1 className="font-heading text-base font-bold text-[var(--text-primary)]">
        {title}
      </h1>
      
      <div className="flex items-center gap-3">
        <div className="bg-[var(--background)] border border-[var(--border)] rounded-full px-3.5 py-1.5 text-xs font-bold text-[var(--text-secondary)]">
          {today}
        </div>
        
        <button className="relative w-9 h-9 bg-[var(--background)] border border-[var(--border)] rounded-full flex items-center justify-center hover:bg-[var(--border)] transition-colors">
          <Bell className="w-4 h-4 text-[var(--text-secondary)]" />
          <span className="absolute top-1.5 right-2 w-2 h-2 bg-[var(--status-red)] rounded-full border-2 border-white" />
        </button>
      </div>
    </header>
  )
}
