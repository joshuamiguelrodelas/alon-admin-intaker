"use client"

import { useState } from "react"
import { Search } from "lucide-react"

interface AllUsersProps {
  onOpenDrawer: (userId: string) => void
}

type FilterType = "all" | "flagged" | "active" | "inactive"

const filters: { id: FilterType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "flagged", label: "Flagged" },
  { id: "active", label: "Active" },
  { id: "inactive", label: "Inactive" },
]

const usersData = [
  { id: "2841", age: 21, gender: "Female", location: "Davao City", affiliation: "Student", joined: "Feb 12", lastActive: "Today", status: "Flagged" },
  { id: "1973", age: 19, gender: "Male", location: "Davao City", affiliation: "Student", joined: "Feb 18", lastActive: "Yesterday", status: "Flagged" },
  { id: "3102", age: 23, gender: "Female", location: "Elsewhere", affiliation: "Working", joined: "Jan 28", lastActive: "Today", status: "Reviewing" },
  { id: "0441", age: 20, gender: "Female", location: "Davao City", affiliation: "Student", joined: "Jan 15", lastActive: "Today", status: "Active" },
  { id: "1837", age: 22, gender: "Male", location: "Davao City", affiliation: "Student", joined: "Jan 20", lastActive: "Today", status: "Active" },
  { id: "2290", age: 18, gender: "Female", location: "Davao City", affiliation: "Student", joined: "Feb 22", lastActive: "Today", status: "Flagged" },
  { id: "0993", age: 24, gender: "Male", location: "Davao City", affiliation: "Both", joined: "Mar 2", lastActive: "3 days ago", status: "Active" },
  { id: "1556", age: 19, gender: "Female", location: "Elsewhere", affiliation: "Student", joined: "Feb 28", lastActive: "5 days ago", status: "Inactive" },
]

const statusColors: Record<string, string> = {
  Flagged: "bg-[var(--status-red-light)] text-[var(--status-red)]",
  Reviewing: "bg-[var(--status-orange-light)] text-[var(--status-orange)]",
  Active: "bg-[var(--background)] text-[var(--text-tertiary)]",
  Inactive: "bg-[var(--background)] text-[var(--text-tertiary)]",
}

export function AllUsers({ onOpenDrawer }: AllUsersProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredData = usersData.filter(user => {
    if (activeFilter === "flagged") return user.status === "Flagged" || user.status === "Reviewing"
    if (activeFilter === "active") return user.status === "Active"
    if (activeFilter === "inactive") return user.status === "Inactive"
    return true
  }).filter(user => {
    if (!searchQuery) return true
    const query = searchQuery.toLowerCase()
    return user.id.includes(query) || user.location.toLowerCase().includes(query)
  })

  return (
    <div>
      <div className="mb-4">
        <h2 className="font-heading text-sm font-bold text-[var(--text-primary)]">All Service Users</h2>
        <p className="text-xs text-[var(--text-tertiary)] font-medium mt-0.5">
          47 registered - 34 active in last 7 days
        </p>
      </div>

      <div className="bg-white rounded-xl border border-[var(--border)] shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-[var(--border)] flex items-center gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
            <input
              type="text"
              placeholder="Search users..."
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
              {filter.label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[var(--background)] border-b border-[var(--border)]">
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">User ID</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Age - Gender</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Location</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Affiliation</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Joined</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Last Active</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((user, idx) => (
                <tr 
                  key={user.id}
                  onClick={() => onOpenDrawer(user.id)}
                  className={`hover:bg-[var(--background)] cursor-pointer transition-colors ${idx !== filteredData.length - 1 ? "border-b border-[var(--border)]" : ""}`}
                >
                  <td className="px-4 py-3.5 text-sm font-bold text-[var(--text-primary)]">#{user.id}</td>
                  <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)] font-semibold">{user.age} - {user.gender}</td>
                  <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)] font-semibold">{user.location}</td>
                  <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)] font-semibold">{user.affiliation}</td>
                  <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)] font-semibold">{user.joined}</td>
                  <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)] font-semibold">{user.lastActive}</td>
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
                      View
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
