"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft,
  User,
  Bell,
  Moon,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Phone,
  Mail,
  Building2,
  Camera
} from "lucide-react"
import type { ViewType } from "@/app/page"
import { useAuth } from "@/lib/auth-context"

interface ProfileViewProps {
  onNavigate: (view: ViewType) => void
}

export function ProfileView({ onNavigate }: ProfileViewProps) {
  const { user, logout } = useAuth()
  const [pushNotifications, setPushNotifications] = useState(true)
  const [darkMode, setDarkMode] = useState(false)

  const handleLogout = () => {
    logout()
  }

  const getRoleBadgeColor = () => {
    switch (user?.role) {
      case "admin": return "bg-amber-100 text-amber-700"
      case "manager": return "bg-emerald-100 text-emerald-700"
      default: return "bg-blue-100 text-blue-700"
    }
  }

  const menuItems = [
    { label: "Notifications", icon: Bell, action: () => onNavigate("notifications"), hasArrow: true },
    { label: "Security", icon: Shield, hasArrow: true },
    { label: "Help & Support", icon: HelpCircle, action: () => onNavigate("chat"), hasArrow: true },
  ]

  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Header */}
      <header className="bg-primary px-4 pb-8 pt-4">
        <div className="flex items-center gap-3 mb-6">
          <button 
            onClick={() => onNavigate("dashboard")}
            className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground active:bg-primary-foreground/20 transition-colors"
          >
            <ArrowLeft className="size-5" />
          </button>
          <h1 className="text-xl font-bold text-primary-foreground">Profile</h1>
        </div>

        {/* Profile Card */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="size-24 rounded-full bg-primary-foreground/20 flex items-center justify-center text-2xl font-bold text-primary-foreground">
              {user?.name?.split(" ").map(n => n[0]).join("") || "U"}
            </div>
            <button className="absolute bottom-0 right-0 size-8 rounded-full bg-card flex items-center justify-center shadow-md">
              <Camera className="size-4 text-primary" />
            </button>
          </div>
          <h2 className="mt-4 text-lg font-bold text-primary-foreground">{user?.name || "User"}</h2>
          <div className="flex items-center gap-2 mt-1">
            <Badge variant="secondary" className={getRoleBadgeColor()}>
              {user?.role?.charAt(0).toUpperCase()}{user?.role?.slice(1)}
            </Badge>
          </div>
          <p className="text-sm text-primary-foreground/70 mt-1">ID: {user?.employeeId}</p>
        </div>
      </header>

      {/* Profile Info Cards */}
      <div className="px-4 -mt-4">
        <Card className="border-0 shadow-md">
          <CardContent className="p-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Mail className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-medium text-foreground">{user?.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Phone className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="text-sm font-medium text-foreground">{user?.phone || "Not provided"}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Building2 className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Department</p>
                <p className="text-sm font-medium text-foreground">{user?.department || "Not assigned"}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Settings */}
      <div className="px-4 mt-6">
        <h3 className="text-sm font-semibold text-muted-foreground mb-3 px-1">SETTINGS</h3>
        <Card className="border-0 shadow-sm">
          <CardContent className="p-0">
            {/* Toggle Settings */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bell className="size-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">Push Notifications</span>
              </div>
              <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Moon className="size-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">Dark Mode</span>
              </div>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Menu Items */}
      <div className="px-4 mt-4">
        <Card className="border-0 shadow-sm">
          <CardContent className="p-0">
            {menuItems.map((item, index) => (
              <button
                key={item.label}
                onClick={item.action}
                className={`flex w-full items-center justify-between p-4 active:bg-muted transition-colors ${
                  index !== menuItems.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <item.icon className="size-5 text-primary" />
                  </div>
                  <span className="text-sm font-medium text-foreground">{item.label}</span>
                </div>
                {item.hasArrow && <ChevronRight className="size-5 text-muted-foreground" />}
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Logout Button */}
      <div className="px-4 mt-6 pb-6">
        <Button 
          variant="outline" 
          onClick={handleLogout}
          className="w-full border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
        >
          <LogOut className="size-4 mr-2" />
          Sign Out
        </Button>
      </div>
    </div>
  )
}
