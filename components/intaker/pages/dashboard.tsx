"use client"

import { AlertCircle, Users, Calendar, CheckCircle, ArrowRight } from "lucide-react"
import type { PageId } from "@/app/intaker/page"

interface DashboardProps {
  onNavigate: (page: PageId) => void
  onOpenDrawer: (userId: string) => void
}

const stats = [
  {
    label: "Pending in Queue",
    value: 8,
    subtitle: "Streak threshold reached",
    icon: AlertCircle,
    iconBg: "bg-[var(--status-red-light)]",
    iconColor: "text-[var(--status-red)]",
    trend: "+3 today",
    trendType: "up" as const,
  },
  {
    label: "Not Yet Contacted",
    value: 5,
    subtitle: "Awaiting first outreach",
    icon: Users,
    iconBg: "bg-[var(--status-orange-light)]",
    iconColor: "text-[var(--status-orange)]",
    trend: "no change",
    trendType: "neutral" as const,
  },
  {
    label: "Sessions Scheduled",
    value: 3,
    subtitle: "This week",
    icon: Calendar,
    iconBg: "bg-[var(--alon-blue-light)]",
    iconColor: "text-[var(--alon-blue)]",
    trend: "+2 today",
    trendType: "down" as const,
  },
  {
    label: "Closed This Month",
    value: 12,
    subtitle: "Successfully scheduled",
    icon: CheckCircle,
    iconBg: "bg-[var(--status-green-light)]",
    iconColor: "text-[var(--status-green)]",
    trend: "+1 today",
    trendType: "down" as const,
  },
]

const priorityUsers = [
  { id: "2290", info: "F, 18", streak: "6 days", flagged: "2 days ago", status: "New", flaggedColor: "text-[var(--status-red)]" },
  { id: "2841", info: "F, 21", streak: "5 days", flagged: "Today", status: "New", flaggedColor: "text-[var(--status-red)]" },
  { id: "1973", info: "M, 19", streak: "4 days", flagged: "Yesterday", status: "New", flaggedColor: "text-[var(--status-orange)]" },
  { id: "3102", info: "F, 23", streak: "3 days", flagged: "Today", status: "Reviewing", flaggedColor: "text-[var(--text-secondary)]" },
]

const todaySchedule = [
  { time: "9:00 AM", name: "User #2290 - Intake Call", subtitle: "Overdue - 6-day streak - Physiological domain", status: "Urgent", type: "urgent" },
  { time: "10:30 AM", name: "User #1204 - Follow-up", subtitle: "Psychologist referral confirmed", status: "Done", type: "done" },
  { time: "2:00 PM", name: "User #0588 - Intake Call", subtitle: "Environmental domain - 3-day streak", status: "Scheduled", type: "scheduled" },
  { time: "4:00 PM", name: "Available slot", subtitle: "Tap to assign", status: "", type: "available" },
]

const pipeline = [
  { label: "Not contacted", count: 5, total: 8, color: "bg-[var(--status-red)]" },
  { label: "Reviewing", count: 2, total: 8, color: "bg-[var(--status-orange)]" },
  { label: "Contacted", count: 1, total: 8, color: "bg-[var(--alon-blue)]" },
  { label: "Scheduled", count: 0, total: 8, color: "bg-[var(--status-green)]" },
]

export function Dashboard({ onNavigate, onOpenDrawer }: DashboardProps) {
  return (
    <div className="space-y-6">
      {/* Alert Banner */}
      <div className="bg-gradient-to-r from-[var(--status-red)]/10 to-orange-500/10 border border-[var(--status-red)]/20 rounded-xl p-4 flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#C62828] to-[#FF7043] flex items-center justify-center flex-shrink-0">
          <AlertCircle className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-extrabold text-[#C62828]">5 users flagged and awaiting initial outreach</div>
          <div className="text-xs text-[#E57373] font-medium">Users #2290, #2841, #1973, #0312, and #2841 have not been contacted. Oldest flag: 2 days ago.</div>
        </div>
        <button 
          onClick={() => onNavigate("queue")}
          className="bg-[#C62828] text-white rounded-full px-4 py-2 text-xs font-extrabold flex items-center gap-1 hover:bg-[#B71C1C] transition-colors flex-shrink-0"
        >
          Go to Queue <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl ${stat.iconBg} flex items-center justify-center`}>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
              </div>
              <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full ${
                stat.trendType === "up" 
                  ? "bg-[var(--status-red-light)] text-[var(--status-red)]"
                  : stat.trendType === "down"
                    ? "bg-[var(--status-green-light)] text-[var(--status-green)]"
                    : "bg-[var(--background)] text-[var(--text-tertiary)]"
              }`}>
                {stat.trend}
              </span>
            </div>
            <div className="font-heading text-3xl font-extrabold text-[var(--text-primary)] leading-none">{stat.value}</div>
            <div className="text-xs font-semibold text-[var(--text-tertiary)] mt-1">{stat.label}</div>
            <div className="text-[11px] text-[var(--text-tertiary)] font-medium mt-0.5">{stat.subtitle}</div>
          </div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-2 gap-4">
        {/* Priority Actions */}
        <div className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-heading text-sm font-bold text-[var(--text-primary)]">Priority Actions</h3>
              <p className="text-xs text-[var(--text-tertiary)] font-medium mt-0.5">Users requiring immediate outreach</p>
            </div>
            <button 
              onClick={() => onNavigate("queue")}
              className="bg-[var(--alon-blue-light)] text-[var(--alon-blue-dark)] rounded-full px-3 py-1 text-xs font-extrabold hover:bg-[var(--alon-blue)] hover:text-white transition-colors"
            >
              View all
            </button>
          </div>
          
          <div className="border border-[var(--border)] rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-[var(--background)] border-b border-[var(--border)]">
                  <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">User</th>
                  <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Streak</th>
                  <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Flagged</th>
                  <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Status</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {priorityUsers.map((user, idx) => (
                  <tr 
                    key={user.id} 
                    className={`hover:bg-[var(--background)] cursor-pointer transition-colors ${idx !== priorityUsers.length - 1 ? "border-b border-[var(--border)]" : ""}`}
                    onClick={() => onOpenDrawer(user.id)}
                  >
                    <td className="px-4 py-3 text-sm font-bold text-[var(--text-primary)]">#{user.id} - {user.info}</td>
                    <td className="px-4 py-3">
                      <span className="bg-[var(--status-red-light)] text-[var(--status-red)] text-[11px] font-extrabold px-2 py-1 rounded-full">
                        {user.streak}
                      </span>
                    </td>
                    <td className={`px-4 py-3 text-sm font-bold ${user.flaggedColor}`}>{user.flagged}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[11px] font-extrabold px-2 py-1 rounded-full ${
                        user.status === "New" 
                          ? "bg-[var(--status-red-light)] text-[var(--status-red)]" 
                          : "bg-[var(--status-orange-light)] text-[var(--status-orange)]"
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <button 
                        onClick={(e) => { e.stopPropagation(); onOpenDrawer(user.id) }}
                        className="bg-[var(--alon-teal-light)] text-[var(--alon-teal-dark)] text-xs font-extrabold px-3 py-1.5 rounded-lg hover:bg-[var(--alon-teal)] hover:text-white transition-colors"
                      >
                        {user.status === "Reviewing" ? "View" : "Contact"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Today's Schedule */}
        <div className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-heading text-sm font-bold text-[var(--text-primary)]">Today&apos;s Schedule</h3>
              <p className="text-xs text-[var(--text-tertiary)] font-medium mt-0.5">
                {new Date().toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric" })}
              </p>
            </div>
            <button 
              onClick={() => onNavigate("schedule")}
              className="bg-[var(--alon-blue-light)] text-[var(--alon-blue-dark)] rounded-full px-3 py-1 text-xs font-extrabold hover:bg-[var(--alon-blue)] hover:text-white transition-colors"
            >
              Full calendar
            </button>
          </div>
          
          <div className="space-y-2">
            {todaySchedule.map((slot, idx) => (
              <div 
                key={idx}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-colors cursor-pointer ${
                  slot.type === "urgent" 
                    ? "bg-[var(--status-red-light)] border-[var(--status-red)]/30"
                    : slot.type === "done" || slot.type === "scheduled"
                      ? "bg-[var(--alon-teal-light)] border-[var(--alon-teal)]"
                      : "border-[var(--border)] hover:border-[var(--alon-teal)]"
                }`}
              >
                <div className="font-heading text-sm font-bold text-[var(--text-primary)] w-16 flex-shrink-0">
                  {slot.time}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-bold text-[var(--text-primary)]">{slot.name}</div>
                  <div className="text-xs text-[var(--text-tertiary)] font-medium truncate">{slot.subtitle}</div>
                </div>
                {slot.status && (
                  <span className={`text-[11px] font-extrabold px-2 py-1 rounded-full flex-shrink-0 ${
                    slot.type === "urgent"
                      ? "bg-[var(--status-red-light)] text-[var(--status-red)]"
                      : slot.type === "done"
                        ? "bg-[var(--status-green-light)] text-[var(--status-green)]"
                        : "bg-[var(--alon-blue-light)] text-[var(--alon-blue-dark)]"
                  }`}>
                    {slot.status}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Outreach Pipeline */}
      <div>
        <div className="mb-3">
          <h3 className="font-heading text-sm font-bold text-[var(--text-primary)]">Outreach Pipeline</h3>
          <p className="text-xs text-[var(--text-tertiary)] font-medium mt-0.5">Status breakdown across all 8 flagged users</p>
        </div>
        <div className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm space-y-3">
          {pipeline.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <span className="text-xs font-bold text-[var(--text-secondary)] w-24 flex-shrink-0">{item.label}</span>
              <div className="flex-1 h-2 bg-[var(--border)] rounded-full overflow-hidden">
                <div 
                  className={`h-full ${item.color} rounded-full transition-all`}
                  style={{ width: `${(item.count / item.total) * 100}%` }}
                />
              </div>
              <span className="text-[11px] font-extrabold text-[var(--text-tertiary)] w-16 text-right">
                {item.count} user{item.count !== 1 ? "s" : ""}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
