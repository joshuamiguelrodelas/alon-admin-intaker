"use client"

import { useState } from "react"
import { X } from "lucide-react"

interface UserDrawerProps {
  open: boolean
  userId: string | null
  onClose: () => void
}

const userMeta: Record<string, { title: string; sub: string }> = {
  "2841": { title: "User #2841", sub: "Female - 21 - Davao City - Student" },
  "1973": { title: "User #1973", sub: "Male - 19 - Davao City - Student" },
  "3102": { title: "User #3102", sub: "Female - 23 - Elsewhere in Mindanao - Working" },
  "0588": { title: "User #0588", sub: "Male - 22 - Davao City - Student" },
  "0312": { title: "User #0312", sub: "Female - 20 - Davao City - Student" },
  "1204": { title: "User #1204", sub: "Male - 24 - Outside Mindanao - Both" },
  "2290": { title: "User #2290", sub: "Female - 18 - Davao City - Student" },
  "0774": { title: "User #0774", sub: "Male - 21 - Elsewhere in Mindanao - Working" },
}

type TabId = "overview" | "contact" | "notes"

export function UserDrawer({ open, userId, onClose }: UserDrawerProps) {
  const [activeTab, setActiveTab] = useState<TabId>("overview")
  
  const user = userId ? userMeta[userId] : null
  
  if (!open || !user) return null

  return (
    <div 
      className="fixed inset-0 bg-[#0A1428]/50 backdrop-blur-sm z-50 flex justify-end"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-[600px] bg-white h-full flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-6 pb-4 border-b border-[var(--border)] flex items-start justify-between flex-shrink-0">
          <div>
            <h2 className="font-heading text-lg font-bold text-[var(--text-primary)]">{user.title}</h2>
            <p className="text-sm text-[var(--text-tertiary)] font-medium mt-1">{user.sub}</p>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[var(--background)] border border-[var(--border)] flex items-center justify-center hover:bg-[var(--border)] transition-colors"
          >
            <X className="w-4 h-4 text-[var(--text-secondary)]" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[var(--border)] flex-shrink-0">
          {[
            { id: "overview" as TabId, label: "Overview" },
            { id: "contact" as TabId, label: "Contact & Schedule" },
            { id: "notes" as TabId, label: "Intake Notes" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3.5 text-sm font-bold border-b-[2.5px] transition-colors ${
                activeTab === tab.id
                  ? "text-[var(--alon-teal-dark)] border-[var(--alon-teal)]"
                  : "text-[var(--text-tertiary)] border-transparent hover:text-[var(--text-secondary)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "overview" && <OverviewTab />}
          {activeTab === "contact" && <ContactTab />}
          {activeTab === "notes" && <NotesTab />}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[var(--border)] flex gap-2.5 flex-shrink-0">
          <button 
            onClick={onClose}
            className="border-2 border-[var(--border)] rounded-full px-5 py-2.5 text-sm font-extrabold text-[var(--text-secondary)] hover:border-[var(--alon-teal)] hover:text-[var(--alon-teal-dark)] transition-colors"
          >
            Close
          </button>
          <button 
            onClick={() => setActiveTab("contact")}
            className="bg-[#C62828] text-white rounded-full px-5 py-2.5 text-sm font-extrabold hover:bg-[#B71C1C] transition-colors"
          >
            Log Contact
          </button>
          <button className="flex-1 bg-[var(--alon-teal)] text-white rounded-full px-5 py-2.5 text-sm font-extrabold shadow-md shadow-[var(--alon-teal)]/30 hover:shadow-lg transition-all">
            Mark as Scheduled
          </button>
        </div>
      </div>
    </div>
  )
}

function OverviewTab() {
  return (
    <div className="space-y-5">
      {/* ESI Indicator */}
      <div className="bg-gradient-to-br from-[#0D1F3C] to-[#0A3464] rounded-xl p-5 flex items-center gap-5">
        <div className="font-heading text-5xl font-extrabold text-white">38</div>
        <div className="flex-1">
          <span className="bg-red-500/20 text-red-300 text-xs font-extrabold px-3 py-1 rounded-full">
            High Risk
          </span>
          <p className="text-xs text-white/50 mt-2 leading-relaxed">
            Persistent high-severity streak. Immediate outreach recommended by intake coordinator.
          </p>
          <div className="flex gap-2 mt-4">
            {[
              { value: "7.8", label: "7-Day Avg" },
              { value: "5", label: "Streak Days", highlight: true },
              { value: "2.4", label: "Variance" },
            ].map((m) => (
              <div key={m.label} className="flex-1 bg-white/10 rounded-lg p-2.5 text-center">
                <div className={`font-heading text-base font-extrabold ${m.highlight ? "text-red-300" : "text-white"}`}>
                  {m.value}
                </div>
                <div className="text-[9px] text-white/40 font-bold uppercase tracking-wider mt-0.5">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Profile */}
      <div>
        <h4 className="text-[10px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-widest mb-3">Profile</h4>
        <div className="bg-[var(--background)] rounded-lg p-1">
          {[
            { key: "User ID", value: "#2841" },
            { key: "Age bracket", value: "21-24" },
            { key: "Gender", value: "Female" },
            { key: "Location", value: "Davao City" },
            { key: "Affiliation", value: "Student" },
            { key: "Language", value: "Filipino" },
            { key: "Joined ALON", value: "Feb 12, 2026" },
            { key: "Last active", value: "Today, 8:14 AM", highlight: true },
          ].map((row, idx, arr) => (
            <div 
              key={row.key} 
              className={`flex justify-between items-center px-4 py-2.5 ${idx !== arr.length - 1 ? "border-b border-[var(--border)]" : ""}`}
            >
              <span className="text-sm text-[var(--text-secondary)] font-semibold">{row.key}</span>
              <span className={`text-sm font-extrabold ${row.highlight ? "text-[var(--alon-teal-dark)]" : "text-[var(--text-primary)]"}`}>
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Flagging History */}
      <div>
        <h4 className="text-[10px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-widest mb-3">Flagging History</h4>
        <div className="space-y-4">
          {[
            { date: "Today - Mar 16 - 8:14 AM", title: "Day 5 of high-severity streak", subtitle: "Severity 8 - Academic domain", color: "bg-[var(--status-red)]" },
            { date: "Mar 14", title: "Referral prompt viewed by user", subtitle: "User did not initiate contact", color: "bg-[var(--status-orange)]" },
            { date: "Mar 13", title: "Flagged - 3-day streak threshold reached", subtitle: "Added to intake queue", color: "bg-[var(--alon-blue)]" },
          ].map((item, idx, arr) => (
            <div key={idx} className="flex gap-3.5 relative">
              {idx !== arr.length - 1 && (
                <div className="absolute left-[7px] top-6 bottom-0 w-0.5 bg-[var(--border)]" />
              )}
              <div className="flex-shrink-0 w-4 flex justify-center pt-0.5">
                <div className={`w-3 h-3 rounded-full ${item.color} border-2 border-white shadow-sm`} />
              </div>
              <div className="pb-2">
                <div className="text-[11px] font-extrabold text-[var(--text-tertiary)] mb-0.5">{item.date}</div>
                <div className="text-sm font-bold text-[var(--text-primary)]">{item.title}</div>
                <div className="text-xs text-[var(--text-tertiary)] font-medium">{item.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ContactTab() {
  return (
    <div className="space-y-6">
      {/* Contact Status */}
      <div>
        <h4 className="text-[10px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-widest mb-3">Contact Status</h4>
        <div className="flex gap-2 flex-wrap mb-4">
          <span className="bg-[var(--status-red-light)] text-[var(--status-red)] text-xs font-extrabold px-3 py-1.5 rounded-full">
            Not yet contacted
          </span>
          <span className="bg-[var(--status-red-light)] text-[var(--status-red)] text-xs font-extrabold px-3 py-1.5 rounded-full">
            Flagged 3 days ago
          </span>
        </div>
        
        <div className="space-y-3">
          <div>
            <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
              Contact Method
            </label>
            <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
              <option>Phone call</option>
              <option>Email</option>
              <option>Google Form link</option>
              <option>In-person</option>
            </select>
          </div>
          
          <div>
            <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
              Contact Outcome
            </label>
            <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
              <option>Select outcome...</option>
              <option>Connected - session scheduled</option>
              <option>Voicemail left</option>
              <option>No response</option>
              <option>Declined services</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
              Brief Outcome Note
            </label>
            <textarea
              rows={3}
              placeholder="Brief non-clinical summary of the contact outcome..."
              className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors resize-none"
            />
          </div>

          <button className="w-full bg-[var(--alon-teal)] text-white rounded-full py-3 font-extrabold text-sm shadow-md shadow-[var(--alon-teal)]/30 hover:shadow-lg transition-all">
            Log Contact Attempt
          </button>
        </div>
      </div>

      {/* Schedule Intake Session */}
      <div>
        <h4 className="text-[10px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-widest mb-3">Schedule Intake Session</h4>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                Date
              </label>
              <input
                type="date"
                defaultValue="2026-03-17"
                className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors"
              />
            </div>
            <div>
              <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                Time
              </label>
              <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
                <option>9:00 AM</option>
                <option>10:30 AM</option>
                <option>2:00 PM</option>
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
              Session Type
            </label>
            <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
              <option>Initial Intake Call</option>
              <option>Psychologist Handoff</option>
              <option>Follow-up Check</option>
            </select>
          </div>

          <button className="w-full bg-[var(--alon-blue)] text-white rounded-full py-3 font-extrabold text-sm shadow-md shadow-[var(--alon-blue)]/30 hover:shadow-lg transition-all">
            Confirm Appointment
          </button>
        </div>
      </div>
    </div>
  )
}

function NotesTab() {
  return (
    <div className="space-y-6">
      {/* Intake Notes */}
      <div>
        <h4 className="text-[10px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-widest mb-3">Intake Notes</h4>
        
        <div className="bg-[var(--background)] rounded-lg px-4 py-3 mb-4 border-l-4 border-[var(--alon-teal)]">
          <p className="text-xs text-[var(--text-secondary)] font-medium leading-relaxed">
            These notes are visible only to PMHA intake staff. Do not include clinical impressions, diagnoses, or direct quotes from the user&apos;s journal entries.
          </p>
        </div>

        <textarea
          rows={6}
          defaultValue="User has not engaged with referral prompt despite 3 views. Dominant stressor appears to be academic - thesis-related. First outreach attempt scheduled for Mar 17. Will try phone call first."
          className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors resize-none leading-relaxed"
        />
        
        <button className="mt-2 bg-[var(--alon-teal-light)] text-[var(--alon-teal-dark)] rounded-lg px-4 py-2 text-xs font-extrabold hover:bg-[var(--alon-teal)] hover:text-white transition-colors">
          Save Notes
        </button>
      </div>

      {/* Intake Record */}
      <div>
        <h4 className="text-[10px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-widest mb-3">Intake Record</h4>
        <div className="bg-[var(--background)] rounded-lg p-1">
          {[
            { key: "Referral source", value: "ALON App - Pattern Flag" },
            { key: "Dominant domain", value: "Academic", tag: true },
            { key: "ESI at flagging", value: "38 - High Risk", danger: true },
            { key: "Streak at flagging", value: "5 consecutive days > 7" },
            { key: "Assigned to", value: "Unassigned - pending" },
          ].map((row, idx, arr) => (
            <div 
              key={row.key} 
              className={`flex justify-between items-center px-4 py-2.5 ${idx !== arr.length - 1 ? "border-b border-[var(--border)]" : ""}`}
            >
              <span className="text-sm text-[var(--text-secondary)] font-semibold">{row.key}</span>
              {row.tag ? (
                <span className="bg-[var(--alon-blue-light)] text-[var(--alon-blue-dark)] text-[11px] font-extrabold px-2 py-1 rounded-full">
                  {row.value}
                </span>
              ) : (
                <span className={`text-sm font-extrabold ${row.danger ? "text-[var(--status-red)]" : "text-[var(--text-primary)]"}`}>
                  {row.value}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
