"use client"

import { useState } from "react"

const weekDays = [
  { day: "Mon", date: 16, active: true },
  { day: "Tue", date: 17, active: false },
  { day: "Wed", date: 18, active: false },
  { day: "Thu", date: 19, active: false },
  { day: "Fri", date: 20, active: false },
  { day: "Sat", date: 21, active: false },
  { day: "Sun", date: 22, active: false },
]

const slots = [
  { time: "9:00 AM", name: "User #2290 - Intake Call", subtitle: "Overdue referral - 6-day streak - Physiological", status: "Urgent", type: "urgent" },
  { time: "10:30 AM", name: "User #1204 - Follow-up Check", subtitle: "Psychologist handoff confirmed", status: "Done", type: "done" },
  { time: "12:00 PM", name: "Available slot", subtitle: "Click to assign", status: "", type: "available" },
  { time: "2:00 PM", name: "User #0588 - Intake Call", subtitle: "Environmental domain - 3-day streak", status: "Scheduled", type: "scheduled" },
  { time: "3:30 PM", name: "Available slot", subtitle: "Click to assign", status: "", type: "available" },
  { time: "4:00 PM", name: "Available slot", subtitle: "Click to assign", status: "", type: "available" },
]

const weekSummary = [
  { date: "Mon - Mar 16", title: "2 intake calls scheduled", subtitle: "User #2290 (urgent), User #0588", color: "bg-[var(--status-red)]" },
  { date: "Tue - Mar 17", title: "1 intake call pending assignment", subtitle: "User #2841 not yet scheduled", color: "bg-[var(--status-orange)]" },
  { date: "Wed - Mar 18", title: "User #1973 - confirmation pending", subtitle: "Waiting for response to outreach message", color: "bg-[var(--alon-blue)]" },
  { date: "Thu - Mar 19", title: "User #1204 - psychologist handoff", subtitle: "Intake complete - transferred to Dr. Cruz", color: "bg-[var(--status-green)]" },
]

export function Scheduling() {
  const [selectedDay, setSelectedDay] = useState(16)

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-heading text-sm font-bold text-[var(--text-primary)]">Scheduling</h2>
          <p className="text-xs text-[var(--text-tertiary)] font-medium mt-0.5">
            Manage intake call and session appointments
          </p>
        </div>
        <button className="bg-[var(--alon-blue-light)] text-[var(--alon-blue-dark)] rounded-full px-4 py-2 text-xs font-extrabold hover:bg-[var(--alon-blue)] hover:text-white transition-colors">
          + New Appointment
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Calendar View */}
        <div className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm">
          <h3 className="font-heading text-sm font-bold text-[var(--text-primary)] mb-4">Week of March 16-22</h3>
          
          {/* Day Strip */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
            {weekDays.map((d) => (
              <button
                key={d.date}
                onClick={() => setSelectedDay(d.date)}
                className={`min-w-[52px] py-2.5 px-1.5 rounded-xl text-center border-2 transition-all flex-shrink-0 ${
                  selectedDay === d.date
                    ? "bg-[var(--alon-teal)] border-[var(--alon-teal)]"
                    : "border-[var(--border)] hover:border-[var(--alon-teal)]"
                }`}
              >
                <div className={`text-[10px] font-extrabold uppercase tracking-wider ${
                  selectedDay === d.date ? "text-white" : "text-[var(--text-tertiary)]"
                }`}>
                  {d.day}
                </div>
                <div className={`font-heading text-lg font-extrabold ${
                  selectedDay === d.date ? "text-white" : "text-[var(--text-primary)]"
                }`}>
                  {d.date}
                </div>
              </button>
            ))}
          </div>

          {/* Time Slots */}
          <div className="space-y-2">
            {slots.map((slot, idx) => (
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
                <div className="font-heading text-sm font-bold text-[var(--text-primary)] w-20 flex-shrink-0">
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

        {/* Right Column */}
        <div className="space-y-4">
          {/* Week Summary */}
          <div className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm">
            <h3 className="font-heading text-sm font-bold text-[var(--text-primary)] mb-4">This Week - Summary</h3>
            
            <div className="space-y-4">
              {weekSummary.map((item, idx) => (
                <div key={idx} className="flex gap-3.5 relative">
                  {idx !== weekSummary.length - 1 && (
                    <div className="absolute left-[7px] top-6 bottom-0 w-0.5 bg-[var(--border)]" />
                  )}
                  <div className="flex-shrink-0 w-4 flex justify-center pt-0.5">
                    <div className={`w-3 h-3 rounded-full ${item.color} border-2 border-white shadow-sm`} />
                  </div>
                  <div className="pb-4">
                    <div className="text-[11px] font-extrabold text-[var(--text-tertiary)] mb-1">{item.date}</div>
                    <div className="text-sm font-bold text-[var(--text-primary)]">{item.title}</div>
                    <div className="text-xs text-[var(--text-tertiary)] font-medium">{item.subtitle}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Assign */}
          <div className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm">
            <h3 className="font-heading text-sm font-bold text-[var(--text-primary)] mb-4">Quick Assign</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                  User ID
                </label>
                <input
                  type="text"
                  placeholder="e.g. #2841"
                  className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                    Date
                  </label>
                  <input
                    type="date"
                    defaultValue="2026-03-16"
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
                    <option>12:00 PM</option>
                    <option>2:00 PM</option>
                    <option>3:30 PM</option>
                    <option>4:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                  Session Type
                </label>
                <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
                  <option>Initial Intake Call</option>
                  <option>Follow-up Check</option>
                  <option>Psychologist Handoff</option>
                </select>
              </div>

              <button className="w-full bg-[var(--alon-teal)] text-white rounded-full py-3 font-extrabold text-sm shadow-md shadow-[var(--alon-teal)]/30 hover:shadow-lg transition-all mt-2">
                Confirm Appointment
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
