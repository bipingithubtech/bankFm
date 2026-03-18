"use client"

import { useState } from "react"
import {
  ArrowLeft,
  Bell,
  Building2,
  ChevronRight,
  Database,
  Globe,
  Key,
  Lock,
  Mail,
  Moon,
  Palette,
  Save,
  Server,
  Shield,
  Smartphone,
  Users,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import type { ViewType } from "@/app/page"

interface SettingsViewProps {
  onNavigate: (view: ViewType) => void
}

export function SettingsView({ onNavigate }: SettingsViewProps) {
  const [settings, setSettings] = useState({
    darkMode: false,
    notifications: true,
    emailAlerts: true,
    twoFactor: false,
    autoLogout: true,
    maintenanceMode: false,
  })

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const settingsSections = [
    {
      title: "Appearance",
      icon: Palette,
      items: [
        { label: "Dark Mode", key: "darkMode" as const, icon: Moon, type: "toggle" },
        { label: "Language", value: "English", icon: Globe, type: "link" },
      ],
    },
    {
      title: "Notifications",
      icon: Bell,
      items: [
        { label: "Push Notifications", key: "notifications" as const, icon: Smartphone, type: "toggle" },
        { label: "Email Alerts", key: "emailAlerts" as const, icon: Mail, type: "toggle" },
      ],
    },
    {
      title: "Security",
      icon: Shield,
      items: [
        { label: "Two-Factor Auth", key: "twoFactor" as const, icon: Key, type: "toggle" },
        { label: "Auto Logout (30 min)", key: "autoLogout" as const, icon: Lock, type: "toggle" },
        { label: "Change Password", icon: Lock, type: "link" },
      ],
    },
    {
      title: "System",
      icon: Server,
      items: [
        { label: "Maintenance Mode", key: "maintenanceMode" as const, icon: Server, type: "toggle" },
        { label: "Database Backup", icon: Database, type: "link" },
        { label: "User Management", icon: Users, type: "link", action: "users" },
        { label: "Branch Settings", icon: Building2, type: "link", action: "branches" },
      ],
    },
  ]

  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground px-4 pt-4 pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigate("dashboard")}
            className="size-10 rounded-full bg-primary-foreground/10 flex items-center justify-center"
          >
            <ArrowLeft className="size-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-bold">Settings</h1>
            <p className="text-xs text-primary-foreground/70">System configuration</p>
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 px-4 py-4 space-y-4 overflow-auto">
        {settingsSections.map((section) => (
          <Card key={section.title} className="border-0 shadow-sm">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <section.icon className="size-5 text-primary" />
                {section.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-1">
              {section.items.map((item, index) => (
                <div
                  key={item.label}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    item.type === "link" ? "active:bg-muted cursor-pointer" : ""
                  }`}
                  onClick={() => {
                    if (item.type === "link" && "action" in item) {
                      if (item.action === "branches") onNavigate("branches")
                      if (item.action === "users") onNavigate("users")
                    }
                  }}
                  role={item.type === "link" ? "button" : undefined}
                  tabIndex={item.type === "link" ? 0 : undefined}
                >
                  <div className="flex items-center gap-3">
                    <item.icon className="size-5 text-muted-foreground" />
                    <span className="text-sm text-foreground">{item.label}</span>
                  </div>
                  {item.type === "toggle" && "key" in item ? (
                    <Switch
                      checked={settings[item.key]}
                      onCheckedChange={() => toggleSetting(item.key)}
                    />
                  ) : (
                    <div className="flex items-center gap-1 text-muted-foreground">
                      {"value" in item && <span className="text-sm">{item.value}</span>}
                      <ChevronRight className="size-4" />
                    </div>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        ))}

        {/* API Configuration */}
        <Card className="border-0 shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Key className="size-5 text-primary" />
              API Configuration
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">API Endpoint</label>
              <Input
                value="https://api.bankfm.com/v1"
                className="h-11"
                readOnly
              />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">API Key</label>
              <Input
                type="password"
                value="••••••••••••••••"
                className="h-11"
                readOnly
              />
            </div>
          </CardContent>
        </Card>

        {/* Version Info */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">BankFM v1.0.0</p>
              <p className="text-xs text-muted-foreground mt-1">Last updated: March 2024</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Save Button */}
      <div className="px-4 pb-4 pt-2">
        <Button className="w-full h-12">
          <Save className="size-5 mr-2" />
          Save Changes
        </Button>
      </div>

      {/* Safe area bottom */}
      <div className="h-[env(safe-area-inset-bottom)]" />
    </div>
  )
}
