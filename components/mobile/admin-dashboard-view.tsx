"use client"

import { useState } from "react"
import {
  Bell,
  Building2,
  ChevronRight,
  ClipboardList,
  Database,
  Plus,
  Search,
  Settings,
  Shield,
  TrendingUp,
  Users,
  Activity,
  Server,
  FileText,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import type { ViewType } from "@/app/page"

interface AdminDashboardViewProps {
  onNavigate: (view: ViewType) => void
}

export function AdminDashboardView({ onNavigate }: AdminDashboardViewProps) {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState("")

  const systemStats = [
    { label: "Total Users", value: "156", change: "+8", icon: Users, color: "text-primary" },
    { label: "Active Branches", value: "24", change: "0", icon: Building2, color: "text-emerald-500" },
    { label: "Open Tickets", value: "47", change: "-5", icon: ClipboardList, color: "text-amber-500" },
    { label: "System Uptime", value: "99.9%", change: "+0.1%", icon: Server, color: "text-green-500" },
  ]

  const systemHealth = [
    { name: "Database", status: "healthy", latency: "12ms" },
    { name: "API Server", status: "healthy", latency: "45ms" },
    { name: "Storage", status: "warning", latency: "120ms" },
    { name: "Auth Service", status: "healthy", latency: "28ms" },
  ]

  const recentActivities = [
    { action: "User Created", user: "Tom Wilson", role: "Technician", time: "5m ago", type: "user" },
    { action: "Branch Added", user: "Admin", role: "System", time: "1h ago", type: "branch" },
    { action: "Role Updated", user: "Sarah Davis", role: "Manager", time: "2h ago", type: "role" },
    { action: "Settings Changed", user: "Admin", role: "System", time: "3h ago", type: "settings" },
  ]

  const usersByRole = [
    { role: "Technicians", count: 85, color: "bg-blue-500" },
    { role: "Managers", count: 42, color: "bg-emerald-500" },
    { role: "Administrators", count: 12, color: "bg-amber-500" },
    { role: "Viewers", count: 17, color: "bg-purple-500" },
  ]

  const quickActions = [
    { label: "Add User", icon: Users, action: "users" },
    { label: "Add Branch", icon: Building2, action: "branches" },
    { label: "System Settings", icon: Settings, action: "settings" },
    { label: "Audit Logs", icon: FileText, action: "auditLogs" },
  ]

  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 pt-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-primary-foreground/80 text-sm">Admin Console</p>
            <h1 className="text-xl font-bold">{user?.name || "Administrator"}</h1>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onNavigate("notifications")}
              className="relative size-10 rounded-full bg-primary-foreground/10 flex items-center justify-center"
            >
              <Bell className="size-5" />
              <span className="absolute -top-1 -right-1 size-5 rounded-full bg-destructive text-xs flex items-center justify-center font-bold">
                3
              </span>
            </button>
            <button
              onClick={() => onNavigate("profile")}
              className="size-10 rounded-full bg-amber-500 flex items-center justify-center font-bold text-white"
            >
              {user?.name?.charAt(0) || "A"}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
          <Input
            placeholder="Search users, branches, settings..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card text-foreground border-0 h-11"
          />
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 px-4 py-4 space-y-4 overflow-auto">
        {/* System Stats */}
        <div className="grid grid-cols-2 gap-3">
          {systemStats.map((stat) => (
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
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-4 gap-2">
              {quickActions.map((action) => (
                <button
                  key={action.label}
                  onClick={() => onNavigate(action.action === "branches" ? "branches" : "profile")}
                  className="flex flex-col items-center justify-center p-3 rounded-lg bg-muted/50 active:bg-muted transition-colors"
                >
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <action.icon className="size-5 text-primary" />
                  </div>
                  <span className="text-xs text-foreground text-center">{action.label}</span>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* System Health */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Activity className="size-5 text-primary" />
                System Health
              </CardTitle>
              <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                All Systems Normal
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {systemHealth.map((service) => (
              <div
                key={service.name}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`size-3 rounded-full ${
                      service.status === "healthy" ? "bg-emerald-500" : "bg-amber-500"
                    }`}
                  />
                  <span className="text-sm font-medium text-foreground">{service.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">{service.latency}</span>
                  {service.status === "healthy" ? (
                    <CheckCircle2 className="size-4 text-emerald-500" />
                  ) : (
                    <AlertTriangle className="size-4 text-amber-500" />
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Users by Role */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Shield className="size-5 text-primary" />
                Users by Role
              </CardTitle>
              <Button variant="ghost" size="sm">
                Manage
                <ChevronRight className="size-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {usersByRole.map((item) => (
                <div key={item.role} className="flex items-center gap-3">
                  <div className={`size-3 rounded-full ${item.color}`} />
                  <span className="text-sm text-foreground flex-1">{item.role}</span>
                  <span className="text-sm font-semibold text-foreground">{item.count}</span>
                  <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color}`}
                      style={{ width: `${(item.count / 156) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <Database className="size-5 text-primary" />
                Recent Activity
              </CardTitle>
              <Button variant="ghost" size="sm">
                View Logs
                <ChevronRight className="size-4 ml-1" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`size-8 rounded-full flex items-center justify-center ${
                      activity.type === "user"
                        ? "bg-blue-100 text-blue-600"
                        : activity.type === "branch"
                        ? "bg-emerald-100 text-emerald-600"
                        : activity.type === "role"
                        ? "bg-purple-100 text-purple-600"
                        : "bg-amber-100 text-amber-600"
                    }`}
                  >
                    {activity.type === "user" ? (
                      <Users className="size-4" />
                    ) : activity.type === "branch" ? (
                      <Building2 className="size-4" />
                    ) : activity.type === "role" ? (
                      <Shield className="size-4" />
                    ) : (
                      <Settings className="size-4" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.user}</p>
                  </div>
                </div>
                <span className="text-xs text-muted-foreground">{activity.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Storage Usage */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Server className="size-5 text-primary" />
              Storage Usage
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-foreground">Database</span>
                  <span className="text-sm font-medium text-foreground">2.4 GB / 10 GB</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[24%]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-foreground">File Storage</span>
                  <span className="text-sm font-medium text-foreground">15.8 GB / 50 GB</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[32%]" />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-foreground">Backup</span>
                  <span className="text-sm font-medium text-foreground">8.2 GB / 20 GB</span>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-amber-500 w-[41%]" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
