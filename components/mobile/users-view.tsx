"use client"

import { useState } from "react"
import {
  ArrowLeft,
  ChevronRight,
  Filter,
  Mail,
  MoreVertical,
  Phone,
  Plus,
  Search,
  Shield,
  User,
  Users,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { ViewType } from "@/app/page"
import type { UserRole } from "@/lib/auth-context"

interface UsersViewProps {
  onNavigate: (view: ViewType) => void
}

export function UsersView({ onNavigate }: UsersViewProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRole, setSelectedRole] = useState<UserRole | "all">("all")

  const users = [
    { id: "1", name: "John Smith", email: "john.smith@bankfm.com", phone: "+1 555-0101", role: "technician" as UserRole, status: "active", branch: "Downtown" },
    { id: "2", name: "Sarah Johnson", email: "sarah.j@bankfm.com", phone: "+1 555-0102", role: "manager" as UserRole, status: "active", branch: "Main Street" },
    { id: "3", name: "Michael Chen", email: "m.chen@bankfm.com", phone: "+1 555-0103", role: "admin" as UserRole, status: "active", branch: "HQ" },
    { id: "4", name: "Emily Davis", email: "e.davis@bankfm.com", phone: "+1 555-0104", role: "technician" as UserRole, status: "inactive", branch: "Westside" },
    { id: "5", name: "Tom Wilson", email: "t.wilson@bankfm.com", phone: "+1 555-0105", role: "technician" as UserRole, status: "active", branch: "Eastside" },
    { id: "6", name: "Lisa Brown", email: "l.brown@bankfm.com", phone: "+1 555-0106", role: "manager" as UserRole, status: "active", branch: "Northside" },
  ]

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRole = selectedRole === "all" || user.role === selectedRole
    return matchesSearch && matchesRole
  })

  const getRoleBadgeColor = (role: UserRole) => {
    switch (role) {
      case "admin": return "bg-amber-100 text-amber-700"
      case "manager": return "bg-emerald-100 text-emerald-700"
      case "technician": return "bg-blue-100 text-blue-700"
    }
  }

  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 pt-4 pb-4">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => onNavigate("dashboard")}
            className="size-10 rounded-full bg-primary-foreground/10 flex items-center justify-center"
          >
            <ArrowLeft className="size-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-bold">User Management</h1>
            <p className="text-xs text-primary-foreground/70">{users.length} total users</p>
          </div>
          <Button size="sm" variant="secondary" className="h-9">
            <Plus className="size-4 mr-1" />
            Add
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
          <Input
            placeholder="Search users..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card text-foreground border-0 h-11"
          />
        </div>
      </header>

      {/* Role Filter */}
      <div className="px-4 py-3 border-b border-border">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {(["all", "technician", "manager", "admin"] as const).map((role) => (
            <button
              key={role}
              onClick={() => setSelectedRole(role)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedRole === role
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {role === "all" ? "All Users" : role.charAt(0).toUpperCase() + role.slice(1) + "s"}
            </button>
          ))}
        </div>
      </div>

      {/* User List */}
      <div className="flex-1 px-4 py-4 space-y-3 overflow-auto">
        {filteredUsers.map((user) => (
          <Card key={user.id} className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className={`size-12 rounded-full flex items-center justify-center text-lg font-bold ${
                  user.role === "admin" 
                    ? "bg-amber-100 text-amber-700" 
                    : user.role === "manager"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-blue-100 text-blue-700"
                }`}>
                  {user.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-sm font-semibold text-foreground">{user.name}</h3>
                    <button className="size-8 rounded-full flex items-center justify-center text-muted-foreground active:bg-muted">
                      <MoreVertical className="size-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className={getRoleBadgeColor(user.role)}>
                      {user.role}
                    </Badge>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      user.status === "active" 
                        ? "bg-emerald-100 text-emerald-700" 
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {user.status}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Mail className="size-3" />
                      <span className="truncate">{user.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Phone className="size-3" />
                      <span>{user.phone}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        {filteredUsers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Users className="size-12 text-muted-foreground/50 mb-3" />
            <p className="text-sm text-muted-foreground">No users found</p>
          </div>
        )}
      </div>
    </div>
  )
}
