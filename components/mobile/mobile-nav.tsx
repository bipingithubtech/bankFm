"use client"

import { LayoutDashboard, ClipboardList, BarChart3, Users, Settings } from "lucide-react"
import type { ViewType } from "@/app/page"
import type { UserRole } from "@/lib/auth-context"

interface MobileNavProps {
  currentView: ViewType
  onNavigate: (view: ViewType) => void
  userRole?: UserRole
}

const baseNavItems = [
  { id: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
  { id: "tickets" as const, label: "Tickets", icon: ClipboardList },
  { id: "reports" as const, label: "Reports", icon: BarChart3 },
]

const adminNavItems = [
  { id: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
  { id: "tickets" as const, label: "Tickets", icon: ClipboardList },
  { id: "users" as const, label: "Users", icon: Users },
  { id: "settings" as const, label: "Settings", icon: Settings },
]

const managerNavItems = [
  { id: "dashboard" as const, label: "Dashboard", icon: LayoutDashboard },
  { id: "tickets" as const, label: "Tickets", icon: ClipboardList },
  { id: "reports" as const, label: "Reports", icon: BarChart3 },
  { id: "users" as const, label: "Team", icon: Users },
]

export function MobileNav({ currentView, onNavigate, userRole }: MobileNavProps) {
  const navItems = userRole === "admin" 
    ? adminNavItems 
    : userRole === "manager" 
    ? managerNavItems 
    : baseNavItems

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card">
      <div className="flex items-center justify-around pb-[env(safe-area-inset-bottom)]">
        {navItems.map((item) => {
          const isActive = currentView === item.id || (currentView === "job" && item.id === "tickets")
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex flex-1 flex-col items-center gap-1 py-3 transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground active:text-primary"
              }`}
            >
              <item.icon className={`size-6 ${isActive ? "stroke-[2.5]" : ""}`} />
              <span className={`text-xs ${isActive ? "font-semibold" : "font-medium"}`}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
