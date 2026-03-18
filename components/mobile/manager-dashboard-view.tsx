"use client"

import { useState } from "react"
import {
  Bell,
  ChevronRight,
  ClipboardList,
  Clock,
  MapPin,
  Plus,
  Search,
  TrendingUp,
  Users,
  Wrench,
  AlertTriangle,
  CheckCircle2,
  BarChart3,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import type { ViewType } from "@/app/page"

interface ManagerDashboardViewProps {
  onNavigate: (view: ViewType) => void
}

export function ManagerDashboardView({ onNavigate }: ManagerDashboardViewProps) {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")

  const stats = [
    { label: "Total Tickets", value: "124", change: "+12%", icon: ClipboardList, color: "text-primary" },
    { label: "Active Technicians", value: "18", change: "+2", icon: Users, color: "text-emerald-500" },
    { label: "Pending Approval", value: "7", change: "-3", icon: Clock, color: "text-amber-500" },
    { label: "Resolved Today", value: "23", change: "+8", icon: CheckCircle2, color: "text-green-500" },
  ]

  const teamPerformance = [
    { name: "John Smith", completed: 12, pending: 2, rating: 4.8 },
    { name: "Mike Johnson", completed: 10, pending: 3, rating: 4.6 },
    { name: "Sarah Davis", completed: 8, pending: 1, rating: 4.9 },
    { name: "Tom Wilson", completed: 7, pending: 4, rating: 4.5 },
  ]

  const urgentTickets = [
    { id: "TKT-2024-089", branch: "Main Street Branch", issue: "AC System Failure", priority: "critical", time: "2h ago" },
    { id: "TKT-2024-091", branch: "Downtown Branch", issue: "Security Door Malfunction", priority: "high", time: "4h ago" },
    { id: "TKT-2024-093", branch: "Westside Branch", issue: "Power Outage", priority: "critical", time: "30m ago" },
  ]

  const branchStatus = [
    { name: "Main Street", tickets: 5, status: "warning" },
    { name: "Downtown", tickets: 3, status: "good" },
    { name: "Westside", tickets: 8, status: "critical" },
    { name: "Eastside", tickets: 2, status: "good" },
  ]

  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 pt-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-primary-foreground/80 text-sm">Welcome back,</p>
            <h1 className="text-xl font-bold">{user?.name || "Manager"}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate("notifications")}
              className="relative size-10 rounded-full bg-primary-foreground/10 flex items-center justify-center"
            >
              <Bell className="size-5" />
              <span className="absolute -top-1 -right-1 size-5 rounded-full bg-destructive text-xs flex items-center justify-center font-bold">
                5
              </span>
            </button>
            <button
              onClick={() => onNavigate("profile")}
              className="size-10 rounded-full bg-primary-foreground/20 flex items-center justify-center font-bold"
            >
              {user?.name?.charAt(0) || "M"}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
          <Input
            placeholder="Search tickets, technicians, branches..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card text-foreground border-0 h-11"
          />
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 px-4 py-4 space-y-4 overflow-auto">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className={`size-5 ${stat.color}`} />
                  <span className="text-xs text-emerald-600 font-medium">{stat.change}</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2">
          <Button
            onClick={() => onNavigate("createTicket")}
            className="flex-1 h-11"
          >
            <Plus className="size-4 mr-2" />
            New Ticket
          </Button>
          <Button
            variant="outline"
            onClick={() => onNavigate("reports")}
            className="flex-1 h-11"
          >
            <BarChart3 className="size-4 mr-2" />
            Reports
          </Button>
        </div>

        {/* Urgent Tickets */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="size-5 text-destructive" />
                Urgent Tickets
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={() => onNavigate("tickets")}>
                View All
                <ChevronRight className="size-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {urgentTickets.map((ticket) => (
              <button
                key={ticket.id}
                onClick={() => onNavigate("ticketDetails")}
                className="w-full p-3 rounded-lg bg-destructive/5 border border-destructive/20 text-left active:bg-destructive/10 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">{ticket.issue}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{ticket.branch}</p>
                  </div>
                  <Badge variant={ticket.priority === "critical" ? "destructive" : "secondary"} className="text-xs">
                    {ticket.priority}
                  </Badge>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-muted-foreground">{ticket.id}</span>
                  <span className="text-xs text-muted-foreground">{ticket.time}</span>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>

        {/* Team Performance */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Users className="size-5 text-primary" />
                Team Performance
              </CardTitle>
              <Button variant="ghost" size="sm">
                Manage
                <ChevronRight className="size-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {teamPerformance.map((member, index) => (
              <div
                key={member.name}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary">{index + 1}</span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{member.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {member.completed} completed, {member.pending} pending
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-foreground">{member.rating}</p>
                  <p className="text-xs text-muted-foreground">rating</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Branch Status */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <MapPin className="size-5 text-primary" />
                Branch Status
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={() => onNavigate("branches")}>
                View All
                <ChevronRight className="size-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2">
              {branchStatus.map((branch) => (
                <button
                  key={branch.name}
                  onClick={() => onNavigate("branches")}
                  className="p-3 rounded-lg bg-muted/50 text-left active:bg-muted transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`size-2 rounded-full ${
                        branch.status === "critical"
                          ? "bg-destructive"
                          : branch.status === "warning"
                          ? "bg-amber-500"
                          : "bg-emerald-500"
                      }`}
                    />
                    <span className="text-sm font-semibold text-foreground">{branch.tickets}</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{branch.name}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Today's Schedule */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="size-5 text-primary" />
              Today&apos;s Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 border-l-4 border-primary">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">10:00</p>
                <p className="text-xs text-muted-foreground">AM</p>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Team Standup Meeting</p>
                <p className="text-xs text-muted-foreground">Review weekly progress</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border-l-4 border-muted-foreground/30">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">2:00</p>
                <p className="text-xs text-muted-foreground">PM</p>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Branch Inspection - Westside</p>
                <p className="text-xs text-muted-foreground">AC system review</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 border-l-4 border-muted-foreground/30">
              <div className="text-center">
                <p className="text-xs text-muted-foreground">4:30</p>
                <p className="text-xs text-muted-foreground">PM</p>
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Vendor Call - HVAC Contractor</p>
                <p className="text-xs text-muted-foreground">Discuss maintenance contract</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
