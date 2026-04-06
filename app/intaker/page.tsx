"use client"

import { useState } from "react"
import { Sidebar } from "@/components/intaker/sidebar"
import { Topbar } from "@/components/intaker/topbar"
import { Dashboard } from "@/components/intaker/pages/dashboard"
import { ReferralQueue } from "@/components/intaker/pages/referral-queue"
import { Scheduling } from "@/components/intaker/pages/scheduling"
import { IntakeForm } from "@/components/intaker/pages/intake-form"
import { AllUsers } from "@/components/intaker/pages/all-users"
import { OutreachLog } from "@/components/intaker/pages/outreach-log"
import { UserDrawer } from "@/components/intaker/user-drawer"
import { LoginScreen } from "@/components/intaker/login-screen"

export type PageId = "dashboard" | "queue" | "schedule" | "intake" | "users" | "contacted"

const pageTitles: Record<PageId, string> = {
  dashboard: "Dashboard",
  queue: "Referral Queue",
  schedule: "Scheduling",
  intake: "New Intake Form",
  users: "All Service Users",
  contacted: "Outreach Log",
}

export default function IntakerPortal() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentPage, setCurrentPage] = useState<PageId>("dashboard")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null)

  const handleOpenDrawer = (userId: string) => {
    setSelectedUserId(userId)
    setDrawerOpen(true)
  }

  const handleCloseDrawer = () => {
    setDrawerOpen(false)
    setSelectedUserId(null)
  }

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--background)]">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        onLogout={() => setIsLoggedIn(false)}
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar title={pageTitles[currentPage]} />
        
        <main className="flex-1 overflow-y-auto p-6">
          {currentPage === "dashboard" && (
            <Dashboard 
              onNavigate={setCurrentPage} 
              onOpenDrawer={handleOpenDrawer}
            />
          )}
          {currentPage === "queue" && (
            <ReferralQueue onOpenDrawer={handleOpenDrawer} />
          )}
          {currentPage === "schedule" && <Scheduling />}
          {currentPage === "intake" && <IntakeForm />}
          {currentPage === "users" && (
            <AllUsers onOpenDrawer={handleOpenDrawer} />
          )}
          {currentPage === "contacted" && <OutreachLog />}
        </main>
      </div>

      <UserDrawer 
        open={drawerOpen}
        userId={selectedUserId}
        onClose={handleCloseDrawer}
      />
    </div>
  )
}
