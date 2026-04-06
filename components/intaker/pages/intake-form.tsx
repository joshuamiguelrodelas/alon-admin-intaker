"use client"

export function IntakeForm() {
  return (
    <div>
      <div className="mb-4">
        <h2 className="font-heading text-sm font-bold text-[var(--text-primary)]">New Intake Form</h2>
        <p className="text-xs text-[var(--text-tertiary)] font-medium mt-0.5">
          Record a new PMHA service user intake manually
        </p>
      </div>

      <div className="max-w-2xl space-y-4">
        {/* Section 1 - Service User Details */}
        <div className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm">
          <h3 className="font-heading text-sm font-bold text-[var(--text-primary)] pb-4 mb-4 border-b border-[var(--border)]">
            Section 1 - Service User Details
          </h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                  ALON User ID (if registered)
                </label>
                <input
                  type="text"
                  placeholder="e.g. #2841 or leave blank"
                  className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors"
                />
              </div>
              <div>
                <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                  Age Bracket
                </label>
                <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
                  <option>Under 18</option>
                  <option>18-20</option>
                  <option>21-24</option>
                  <option>25-30</option>
                  <option>30+</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                  Gender
                </label>
                <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
                  <option>Female</option>
                  <option>Male</option>
                  <option>Non-binary</option>
                  <option>Prefer not to say</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                  Location
                </label>
                <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
                  <option>Davao City</option>
                  <option>Elsewhere in Mindanao</option>
                  <option>Outside Mindanao</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                  Affiliation
                </label>
                <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
                  <option>Student</option>
                  <option>Working</option>
                  <option>Both</option>
                  <option>Neither</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                  Referral Source
                </label>
                <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
                  <option>ALON App - Pattern Flag</option>
                  <option>Walk-in</option>
                  <option>School Referral</option>
                  <option>Self-referral</option>
                  <option>Family Referral</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2 - Presenting Concern */}
        <div className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm">
          <h3 className="font-heading text-sm font-bold text-[var(--text-primary)] pb-4 mb-4 border-b border-[var(--border)]">
            Section 2 - Presenting Concern
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                Primary Concern Domain
              </label>
              <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
                <option>Academic</option>
                <option>Relational</option>
                <option>Financial</option>
                <option>Environmental</option>
                <option>Physiological</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                Intake Notes (non-clinical summary)
              </label>
              <textarea
                rows={4}
                placeholder="Describe the presenting concern in plain language. Do not include diagnostic impressions - this field is for intake coordination only."
                className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors resize-none leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                  ESI Score at Flagging
                </label>
                <input
                  type="text"
                  placeholder="e.g. 38"
                  className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors"
                />
              </div>
              <div>
                <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                  Consecutive Streak Days
                </label>
                <input
                  type="text"
                  placeholder="e.g. 5"
                  className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 3 - Scheduling */}
        <div className="bg-white rounded-xl border border-[var(--border)] p-5 shadow-sm">
          <h3 className="font-heading text-sm font-bold text-[var(--text-primary)] pb-4 mb-4 border-b border-[var(--border)]">
            Section 3 - Scheduling
          </h3>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                  Intake Call Date
                </label>
                <input
                  type="date"
                  defaultValue="2026-03-16"
                  className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors"
                />
              </div>
              <div>
                <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                  Intake Call Time
                </label>
                <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
                  <option>9:00 AM</option>
                  <option>10:30 AM</option>
                  <option>12:00 PM</option>
                  <option>2:00 PM</option>
                  <option>3:30 PM</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-extrabold text-[var(--text-secondary)] uppercase tracking-wider mb-1.5">
                Assign to Psychologist
              </label>
              <select className="w-full border-2 border-[var(--border)] rounded-lg px-3 py-2.5 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--alon-teal)] transition-colors appearance-none bg-white">
                <option>Dr. Cruz (Psychologist)</option>
                <option>Dr. Lim (Psychologist)</option>
                <option>Unassigned - pending review</option>
              </select>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button className="flex-1 bg-[var(--alon-teal)] text-white rounded-full py-3.5 font-extrabold text-sm shadow-md shadow-[var(--alon-teal)]/30 hover:shadow-lg transition-all">
            Submit Intake Record
          </button>
          <button className="bg-white text-[var(--text-secondary)] border-2 border-[var(--border)] rounded-full px-6 py-3.5 font-extrabold text-sm hover:border-[var(--text-tertiary)] transition-colors">
            Clear Form
          </button>
        </div>
      </div>
    </div>
  )
}
