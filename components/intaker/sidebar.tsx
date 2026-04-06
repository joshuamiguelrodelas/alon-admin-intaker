"use client"

import { 
  LayoutGrid, 
  Users, 
  Calendar, 
  PlusSquare, 
  UserCircle, 
  MessageSquare,
  Shield,
  LogOut
} from "lucide-react"
import type { PageId } from "@/app/intaker/page"
import Image from "next/image"

interface SidebarProps {
  currentPage: PageId
  onNavigate: (page: PageId) => void
  onLogout: () => void
}

const navItems: { id: PageId; label: string; icon: React.ElementType; badge?: number; section: "triage" | "records" }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutGrid, section: "triage" },
  { id: "queue", label: "Referral Queue", icon: Users, badge: 8, section: "triage" },
  { id: "schedule", label: "Scheduling", icon: Calendar, section: "triage" },
  { id: "intake", label: "New Intake Form", icon: PlusSquare, section: "triage" },
  { id: "users", label: "All Service Users", icon: UserCircle, section: "records" },
  { id: "contacted", label: "Outreach Log", icon: MessageSquare, section: "records" },
]

export function Sidebar({ currentPage, onNavigate, onLogout }: SidebarProps) {
  const triageItems = navItems.filter(item => item.section === "triage")
  const recordItems = navItems.filter(item => item.section === "records")

  return (
    <aside className="w-64 h-screen flex-shrink-0 bg-[var(--alon-navy)] flex flex-col overflow-y-auto">
      {/* Brand */}
      <div className="p-5 pb-4">
        <div className="-mb-2">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Official%20Logo%20Text-fgcazGUdLXMVc9Ce9XETMPAPHoNuTg.png"
            alt="ALON"
            width={140}
            height={44}
            className="w-32 h-auto object-contain brightness-0 invert"
          />
        </div>
        <div className="inline-flex items-center gap-1.5 bg-[var(--sidebar-accent)] border border-[var(--alon-teal)]/30 text-[var(--alon-teal)] text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full">
          <Shield className="w-2.5 h-2.5" />
          Intake Coordinator
        </div>
      </div>

      <div className="h-px bg-white/10 mx-4" />

      {/* Triage Section */}
      <div className="pt-4">
        <div className="px-4 pb-2 text-[10px] font-extrabold text-white/30 uppercase tracking-widest">
          Triage
        </div>
        {triageItems.map((item) => (
          <NavItem
            key={item.id}
            {...item}
            isActive={currentPage === item.id}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </div>

      <div className="h-px bg-white/10 mx-4 mt-3" />

      {/* Records Section */}
      <div className="pt-4">
        <div className="px-4 pb-2 text-[10px] font-extrabold text-white/30 uppercase tracking-widest">
          Records
        </div>
        {recordItems.map((item) => (
          <NavItem
            key={item.id}
            {...item}
            isActive={currentPage === item.id}
            onClick={() => onNavigate(item.id)}
          />
        ))}
      </div>

      {/* User Profile */}
      <div className="mt-auto p-4">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-2.5 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#006D94] to-[var(--alon-teal)] flex items-center justify-center text-white font-heading text-xs font-bold flex-shrink-0">
            MS
          </div>
          <div className="flex-1 text-left">
            <div className="text-sm font-bold text-white">M. Santos</div>
            <div className="text-[10px] text-white/40 font-medium flex items-center gap-1">
              Intake Officer
              <LogOut className="w-2.5 h-2.5" />
            </div>
          </div>
        </button>
      </div>
    </aside>
  )
}

interface NavItemProps {
  id: string
  label: string
  icon: React.ElementType
  badge?: number
  isActive: boolean
  onClick: () => void
}

function NavItem({ label, icon: Icon, badge, isActive, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2.5 px-4 py-2.5 my-0.5 relative transition-all text-left ${
        isActive 
          ? "bg-[var(--sidebar-accent)] text-white" 
          : "text-white/50 hover:bg-white/5 hover:text-white/85"
      }`}
    >
      {isActive && (
        <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-[var(--alon-teal)] rounded-r" />
      )}
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
        isActive ? "bg-[var(--alon-teal)]/20" : "bg-white/5"
      }`}>
        <Icon className="w-4 h-4" />
      </div>
      <span className="text-sm font-bold">{label}</span>
      {badge && (
        <span className="ml-auto bg-[var(--status-red)]/85 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full">
          {badge}
        </span>
      )}
    </button>
  )
}
