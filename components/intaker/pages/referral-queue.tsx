"use client"

import { useState } from "react"
import { Search } from "lucide-react"

interface ReferralQueueProps {
  onOpenDrawer: (userId: string) => void
}

type FilterType = "all" | "not_contacted" | "in_progress" | "scheduled"

const filters: { id: FilterType; label: string; count: number }[] = [
  { id: "all", label: "All", count: 8 },
  { id: "not_contacted", label: "Not Contacted", count: 5 },
  { id: "in_progress", label: "In Progress", count: 2 },
  { id: "scheduled", label: "Scheduled", count: 1 },
]

const queueData = [
  { id: "2290", info: "F, 18", streak: "6 days", esi: 36, esiLevel: "high", domain: "Physiological", domainColor: "ph", flagged: "2 days ago", flaggedColor: "text-[var(--status-red)]", lastActive: "Today, 9:01 AM", status: "New" },
  { id: "2841", info: "F, 21", streak: "5 days", esi: 38, esiLevel: "high", domain: "Academic", domainColor: "ac", flagged: "Today", flaggedColor: "text-[var(--text-primary)]", lastActive: "Today, 8:14 AM", status: "New" },
  { id: "1973", info: "M, 19", streak: "4 days", esi: 44, esiLevel: "high", domain: "Relational", domainColor: "re", flagged: "Yesterday", flaggedColor: "text-[var(--text-primary)]", lastActive: "Yesterday, 11:30 PM", status: "New" },
  { id: "0312", info: "F, 20", streak: "4 days", esi: 41, esiLevel: "high", domain: "Relational", domainColor: "re", flagged: "Today", flaggedColor: "text-[var(--text-primary)]", lastActive: "Today, 6:30 AM", status: "New" },
  { id: "3102", info: "F, 23", streak: "3 days", esi: 51, esiLevel: "medium", domain: "Financial", domainColor: "fi", flagged: "Today", flaggedColor: "text-[var(--text-primary)]", lastActive: "Today, 7:52 AM", status: "Reviewing" },
  { id: "0588", info: "M, 22", streak: "3 days", esi: 55, esiLevel: "medium", domain: "Environmental", domainColor: "en", flagged: "2 days ago", flaggedColor: "text-[var(--text-primary)]", lastActive: "2 days ago", status: "Reviewing" },
  { id: "0774", info: "M, 21", streak: "3 days", esi: 53, esiLevel: "medium", domain: "Financial", domainColor: "fi", flagged: "3 days ago", flaggedColor: "text-[var(--text-primary)]", lastActive: "3 days ago", status: "Reviewing" },
  { id: "1204", info: "M, 24", streak: "3 days", esi: 58, esiLevel: "medium", domain: "Academic", domainColor: "ac", flagged: "Yesterday", flaggedColor: "text-[var(--text-primary)]", lastActive: "Yesterday", status: "Scheduled" },
]

const domainColors: Record<string, string> = {
  ac: "bg-[var(--alon-blue-light)] text-[var(--alon-blue-dark)]",
  re: "bg-[var(--alon-teal-light)] text-[var(--alon-teal-dark)]",
  fi: "bg-[var(--status-orange-light)] text-[var(--status-orange)]",
  en: "bg-purple-100 text-purple-700",
  ph: "bg-[var(--status-red-light)] text-[var(--status-red)]",
}

const statusColors: Record<string, string> = {
  New: "bg-[var(--status-red-light)] text-[var(--status-red)]",
  Reviewing: "bg-[var(--status-orange-light)] text-[var(--status-orange)]",
  Scheduled: "bg-[var(--alon-blue-light)] text-[var(--alon-blue-dark)]",
}

export function ReferralQueue({ onOpenDrawer }: ReferralQueueProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredData = queueData.filter(user => {
    if (activeFilter === "not_contacted") return user.status === "New"
    if (activeFilter === "in_progress") return user.status === "Reviewing"
    if (activeFilter === "scheduled") return user.status === "Scheduled"
    return true
  }).filter(user => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return user.id.includes(query) || user.domain.toLowerCase().includes(query) || user.status.toLowerCase().includes(query)
  })

  return (
    <div>
      <div className="mb-4">
        <h2 className="font-heading text-sm font-bold text-[var(--text-primary)]">Referral Queue</h2>
        <p className="text-xs text-[var(--text-tertiary)] font-medium mt-0.5">
          8 users have reached the high-severity streak threshold - sorted by urgency
        </p>
      </div>

      <div className="bg-white rounded-xl border border-[var(--border)] shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-[var(--border)] flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
            <input
              type="text"
              placeholder="Search by user ID, domain, status..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border-2 border-[var(--border)] rounded-lg text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-blue)] bg-[var(--background)] transition-colors"
            />
          </div>
          
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-3 py-2 rounded-lg text-xs font-bold border-2 transition-colors ${
                activeFilter === filter.id
                  ? "border-[var(--alon-teal)] bg-[var(--alon-teal-light)] text-[var(--alon-teal-dark)]"
                  : "border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--alon-teal)] hover:text-[var(--alon-teal-dark)]"
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[var(--background)] border-b border-[var(--border)]">
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Streak</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">ESI</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Domain</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Flagged</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Last Active</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Status</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((user, idx) => (
                <tr 
                  key={user.id}
                  onClick={() => onOpenDrawer(user.id)}
                  className={`hover:bg-[var(--background)] cursor-pointer transition-colors ${idx !== filteredData.length - 1 ? "border-b border-[var(--border)]" : ""}`}
                >
                  <td className="px-4 py-3.5 text-sm font-bold text-[var(--text-primary)]">
                    #{user.id} - {user.info}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="bg-[var(--status-red-light)] text-[var(--status-red)] text-[11px] font-extrabold px-2 py-1 rounded-full">
                      {user.streak}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`font-heading text-sm font-bold px-2.5 py-1 rounded-full ${
                      user.esiLevel === "high" 
                        ? "bg-[var(--status-red-light)] text-[var(--status-red)]" 
                        : "bg-[var(--status-orange-light)] text-[var(--status-orange)]"
                    }`}>
                      {user.esiLevel === "high" ? "!" : "^"} {user.esi}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-[11px] font-extrabold px-2 py-1 rounded-full ${domainColors[user.domainColor]}`}>
                      {user.domain}
                    </span>
                  </td>
                  <td className={`px-4 py-3.5 text-sm font-bold ${user.flaggedColor}`}>
                    {user.flagged}
                  </td>
                  <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)] font-semibold">
                    {user.lastActive}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-[11px] font-extrabold px-2 py-1 rounded-full ${statusColors[user.status]}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <button 
                      onClick={(e) => { e.stopPropagation(); onOpenDrawer(user.id) }}
                      className="bg-[var(--alon-teal-light)] text-[var(--alon-teal-dark)] text-xs font-extrabold px-3 py-1.5 rounded-lg hover:bg-[var(--alon-teal)] hover:text-white transition-colors"
                    >
                      Open Record
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
