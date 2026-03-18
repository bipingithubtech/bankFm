"use client"

import { useState } from "react"
import { MobileNav } from "@/components/mobile/mobile-nav"
import { DashboardView } from "@/components/mobile/dashboard-view"
import { TicketsView } from "@/components/mobile/tickets-view"
import { ReportsView } from "@/components/mobile/reports-view"
import { JobView } from "@/components/mobile/job-view"
import { ProfileView } from "@/components/mobile/profile-view"
import { TicketDetailsView } from "@/components/mobile/ticket-details-view"
import { CreateTicketView } from "@/components/mobile/create-ticket-view"
import { BranchesView } from "@/components/mobile/branches-view"
import { NotificationsView } from "@/components/mobile/notifications-view"
import { JobHistoryView } from "@/components/mobile/job-history-view"
import { ScannerView } from "@/components/mobile/scanner-view"
import { ChatView } from "@/components/mobile/chat-view"
import { LoginView } from "@/components/mobile/login-view"
import { ManagerDashboardView } from "@/components/mobile/manager-dashboard-view"
import { AdminDashboardView } from "@/components/mobile/admin-dashboard-view"
import { UsersView } from "@/components/mobile/users-view"
import { SettingsView } from "@/components/mobile/settings-view"
import { AuthProvider, useAuth } from "@/lib/auth-context"
import { Loader2 } from "lucide-react"

export type ViewType = 
  | "dashboard" 
  | "tickets" 
  | "reports" 
  | "job" 
  | "profile" 
  | "ticketDetails" 
  | "createTicket" 
  | "branches" 
  | "notifications" 
  | "jobHistory" 
  | "scanner" 
  | "chat"
  | "users"
  | "settings"

function AppContent() {
  const { user, isAuthenticated, isLoading } = useAuth()
  const [currentView, setCurrentView] = useState<ViewType>("dashboard")

  // Show loading spinner while checking auth
  if (isLoading) {
    return (
      <div className="flex min-h-svh items-center justify-center bg-primary">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="size-10 text-primary-foreground animate-spin" />
          <p className="text-primary-foreground/80">Loading...</p>
        </div>
      </div>
    )
  }

  // Show login if not authenticated
  if (!isAuthenticated) {
    return <LoginView />
  }

  // Role-based dashboard selection
  const renderDashboard = () => {
    switch (user?.role) {
      case "admin":
        return <AdminDashboardView onNavigate={setCurrentView} />
      case "manager":
        return <ManagerDashboardView onNavigate={setCurrentView} />
      default:
        return <DashboardView onNavigate={setCurrentView} />
    }
  }

  // Views that should hide the bottom nav
  const hideNavViews: ViewType[] = [
    "job", 
    "profile", 
    "ticketDetails", 
    "createTicket", 
    "branches", 
    "notifications", 
    "jobHistory", 
    "scanner", 
    "chat",
    "users",
    "settings"
  ]
  const showNav = !hideNavViews.includes(currentView)

  // Role-based nav items
  const getNavItemsForRole = () => {
    switch (user?.role) {
      case "admin":
        return ["dashboard", "tickets", "reports"] as ViewType[]
      case "manager":
        return ["dashboard", "tickets", "reports"] as ViewType[]
      default:
        return ["dashboard", "tickets", "reports"] as ViewType[]
    }
  }

  return (
    <div className="flex min-h-svh flex-col bg-background">
      {/* Safe area top padding for mobile */}
      <div className="h-[env(safe-area-inset-top)] bg-primary" />
      
      {/* Main Content Area */}
      <main className={`flex-1 overflow-auto ${showNav ? "pb-20" : ""}`}>
        {currentView === "dashboard" && renderDashboard()}
        {currentView === "tickets" && <TicketsView onNavigate={setCurrentView} />}
        {currentView === "reports" && <ReportsView />}
        {currentView === "job" && <JobView onBack={() => setCurrentView("tickets")} />}
        {currentView === "profile" && <ProfileView onNavigate={setCurrentView} />}
        {currentView === "ticketDetails" && <TicketDetailsView onNavigate={setCurrentView} />}
        {currentView === "createTicket" && <CreateTicketView onNavigate={setCurrentView} />}
        {currentView === "branches" && <BranchesView onNavigate={setCurrentView} />}
        {currentView === "notifications" && <NotificationsView onNavigate={setCurrentView} />}
        {currentView === "jobHistory" && <JobHistoryView onNavigate={setCurrentView} />}
        {currentView === "scanner" && <ScannerView onNavigate={setCurrentView} />}
        {currentView === "chat" && <ChatView onNavigate={setCurrentView} />}
        {currentView === "users" && <UsersView onNavigate={setCurrentView} />}
        {currentView === "settings" && <SettingsView onNavigate={setCurrentView} />}
      </main>

      {/* Bottom Navigation */}
      {showNav && (
        <MobileNav 
          currentView={currentView} 
          onNavigate={setCurrentView}
          userRole={user?.role}
        />
      )}
    </div>
  )
}

export default function Page() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
