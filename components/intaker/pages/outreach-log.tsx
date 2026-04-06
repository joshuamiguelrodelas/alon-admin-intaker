"use client"

const logData = [
  { date: "Mar 16 - 10:31 AM", userId: "1204", method: "Phone call", outcome: "Connected - Session scheduled", outcomeType: "success", followUp: "Mar 19 - psychologist handoff", loggedBy: "M. Santos" },
  { date: "Mar 15 - 2:14 PM", userId: "0588", method: "Google Form link sent", outcome: "Form completed - Awaiting call", outcomeType: "scheduled", followUp: "Mar 16 - 2:00 PM", loggedBy: "M. Santos" },
  { date: "Mar 15 - 9:05 AM", userId: "0774", method: "Email", outcome: "No response yet", outcomeType: "pending", followUp: "Follow up Mar 17", loggedBy: "M. Santos" },
  { date: "Mar 14 - 3:40 PM", userId: "3102", method: "Phone call", outcome: "Voicemail left", outcomeType: "pending", followUp: "Retry Mar 16", loggedBy: "M. Santos" },
  { date: "Mar 13 - 11:20 AM", userId: "0441", method: "Phone call", outcome: "Connected - Referred to psychologist", outcomeType: "success", followUp: "Closed", loggedBy: "M. Santos" },
  { date: "Mar 12 - 4:00 PM", userId: "1837", method: "Email", outcome: "Connected - Self-resolved", outcomeType: "success", followUp: "Monitoring", loggedBy: "M. Santos" },
]

const outcomeColors: Record<string, string> = {
  success: "bg-[var(--status-green-light)] text-[var(--status-green)]",
  scheduled: "bg-[var(--alon-blue-light)] text-[var(--alon-blue-dark)]",
  pending: "bg-[var(--status-orange-light)] text-[var(--status-orange)]",
}

export function OutreachLog() {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-heading text-sm font-bold text-[var(--text-primary)]">Outreach Log</h2>
          <p className="text-xs text-[var(--text-tertiary)] font-medium mt-0.5">
            Record of all contact attempts and outcomes
          </p>
        </div>
        <button className="bg-[var(--alon-blue-light)] text-[var(--alon-blue-dark)] rounded-full px-4 py-2 text-xs font-extrabold hover:bg-[var(--alon-blue)] hover:text-white transition-colors">
          + Log New Contact
        </button>
      </div>

      <div className="bg-white rounded-xl border border-[var(--border)] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[var(--background)] border-b border-[var(--border)]">
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Date</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">User</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Contact Method</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Outcome</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Follow-up</th>
                <th className="px-4 py-3 text-left text-[11px] font-extrabold text-[var(--text-tertiary)] uppercase tracking-wider">Logged by</th>
              </tr>
            </thead>
            <tbody>
              {logData.map((log, idx) => (
                <tr 
                  key={idx}
                  className={`hover:bg-[var(--background)] transition-colors ${idx !== logData.length - 1 ? "border-b border-[var(--border)]" : ""}`}
                >
                  <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)] font-semibold">{log.date}</td>
                  <td className="px-4 py-3.5 text-sm font-bold text-[var(--text-primary)]">#{log.userId}</td>
                  <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)] font-semibold">{log.method}</td>
                  <td className="px-4 py-3.5">
                    <span className={`text-[11px] font-extrabold px-2 py-1 rounded-full ${outcomeColors[log.outcomeType]}`}>
                      {log.outcome}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)] font-semibold">{log.followUp}</td>
                  <td className="px-4 py-3.5 text-sm text-[var(--text-secondary)] font-semibold">{log.loggedBy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
