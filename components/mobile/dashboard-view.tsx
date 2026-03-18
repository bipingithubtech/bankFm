"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ClipboardList, 
  AlertCircle, 
  Wrench, 
  CheckCircle2,
  ChevronRight,
  Building2,
  Bell,
  User,
  QrCode,
  History,
  MapPin,
  MessageSquare
} from "lucide-react"
import type { ViewType } from "@/app/page"

interface DashboardViewProps {
  onNavigate: (view: ViewType) => void
}

const stats = [
  { label: "Total Tickets", value: "24", icon: ClipboardList, color: "bg-primary" },
  { label: "Open", value: "8", icon: AlertCircle, color: "bg-destructive" },
  { label: "In Progress", value: "6", icon: Wrench, color: "bg-warning" },
  { label: "Completed", value: "10", icon: CheckCircle2, color: "bg-success" },
]

const recentTickets = [
  { id: "TKT-001", branch: "Downtown Main", category: "Electrical", status: "Open" },
  { id: "TKT-002", branch: "Westside Center", category: "Plumbing", status: "In Progress" },
  { id: "TKT-003", branch: "Harbor Point", category: "Electrical", status: "Completed" },
]

const quickActions = [
  { label: "New Ticket", icon: ClipboardList, view: "createTicket" as ViewType, primary: true },
  { label: "Scanner", icon: QrCode, view: "scanner" as ViewType, primary: false },
  { label: "Branches", icon: MapPin, view: "branches" as ViewType, primary: false },
  { label: "History", icon: History, view: "jobHistory" as ViewType, primary: false },
]

export function DashboardView({ onNavigate }: DashboardViewProps) {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="bg-primary px-4 pb-6 pt-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-card">
              <Building2 className="size-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-primary-foreground">BankFM</h1>
              <p className="text-sm text-primary-foreground/70">Facility Management</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => onNavigate("notifications")}
              className="relative flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground active:bg-primary-foreground/20 transition-colors"
            >
              <Bell className="size-5" />
              <span className="absolute top-1 right-1 size-2 rounded-full bg-destructive" />
            </button>
            <button 
              onClick={() => onNavigate("profile")}
              className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground active:bg-primary-foreground/20 transition-colors"
            >
              <User className="size-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="px-4 -mt-3">
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-0 shadow-md">
              <CardContent className="flex items-center gap-3 p-4">
                <div className={`flex size-10 items-center justify-center rounded-full ${stat.color}`}>
                  <stat.icon className="size-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 px-4">
        <h2 className="text-base font-semibold text-foreground mb-3">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <button 
              key={action.label}
              onClick={() => onNavigate(action.view)}
              className={`flex flex-col items-center gap-2 rounded-xl p-3 transition-colors ${
                action.primary 
                  ? "bg-primary text-primary-foreground active:opacity-90" 
                  : "bg-card border border-border text-foreground active:bg-muted"
              }`}
            >
              <action.icon className={`size-6 ${action.primary ? "" : "text-primary"}`} />
              <span className="text-xs font-medium">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Tickets */}
      <div className="mt-6 px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-semibold text-foreground">Recent Tickets</h2>
          <button 
            onClick={() => onNavigate("tickets")}
            className="text-sm font-medium text-primary"
          >
            View All
          </button>
        </div>
        <div className="space-y-3">
          {recentTickets.map((ticket) => (
            <Card 
              key={ticket.id} 
              className="border-0 shadow-sm active:bg-muted transition-colors cursor-pointer"
              onClick={() => onNavigate("ticketDetails")}
            >
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-primary">{ticket.id}</span>
                    <Badge 
                      variant="secondary" 
                      className="text-xs px-2 py-0"
                    >
                      {ticket.category}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{ticket.branch}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    className={
                      ticket.status === "Open"
                        ? "bg-destructive text-destructive-foreground"
                        : ticket.status === "In Progress"
                          ? "bg-warning text-warning-foreground"
                          : "bg-success text-success-foreground"
                    }
                  >
                    {ticket.status}
                  </Badge>
                  <ChevronRight className="size-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Support Chat Button */}
      <div className="fixed bottom-24 right-4 z-40">
        <button
          onClick={() => onNavigate("chat")}
          className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg active:opacity-90 transition-opacity"
        >
          <MessageSquare className="size-6" />
        </button>
      </div>

      {/* Bottom Spacing */}
      <div className="h-6" />
    </div>
  )
}
