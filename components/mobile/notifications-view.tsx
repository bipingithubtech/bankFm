"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft,
  Bell,
  ClipboardList,
  AlertCircle,
  CheckCircle2,
  Clock,
  User,
  Trash2,
  Settings
} from "lucide-react"
import type { ViewType } from "@/app/page"

interface NotificationsViewProps {
  onNavigate: (view: ViewType) => void
}

type NotificationType = "assignment" | "update" | "reminder" | "completion" | "alert"

interface Notification {
  id: number
  type: NotificationType
  title: string
  message: string
  time: string
  read: boolean
  ticketId?: string
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    type: "assignment",
    title: "New Job Assigned",
    message: "You have been assigned to TKT-007 at Downtown Main Branch",
    time: "5 min ago",
    read: false,
    ticketId: "TKT-007",
  },
  {
    id: 2,
    type: "alert",
    title: "High Priority Alert",
    message: "TKT-008 at Westside Center requires immediate attention",
    time: "1 hour ago",
    read: false,
    ticketId: "TKT-008",
  },
  {
    id: 3,
    type: "update",
    title: "Ticket Updated",
    message: "Branch manager added comments to TKT-005",
    time: "2 hours ago",
    read: true,
    ticketId: "TKT-005",
  },
  {
    id: 4,
    type: "reminder",
    title: "Job Reminder",
    message: "TKT-004 scheduled for tomorrow at 9:00 AM",
    time: "3 hours ago",
    read: true,
    ticketId: "TKT-004",
  },
  {
    id: 5,
    type: "completion",
    title: "Job Completed",
    message: "TKT-003 has been marked as completed and verified",
    time: "Yesterday",
    read: true,
    ticketId: "TKT-003",
  },
  {
    id: 6,
    type: "assignment",
    title: "New Job Assigned",
    message: "You have been assigned to TKT-002 at Harbor Point Branch",
    time: "Yesterday",
    read: true,
    ticketId: "TKT-002",
  },
]

const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case "assignment":
      return <ClipboardList className="size-5 text-primary" />
    case "update":
      return <User className="size-5 text-primary" />
    case "reminder":
      return <Clock className="size-5 text-warning" />
    case "completion":
      return <CheckCircle2 className="size-5 text-success" />
    case "alert":
      return <AlertCircle className="size-5 text-destructive" />
  }
}

const getNotificationBg = (type: NotificationType) => {
  switch (type) {
    case "assignment":
      return "bg-primary/10"
    case "update":
      return "bg-primary/10"
    case "reminder":
      return "bg-warning/10"
    case "completion":
      return "bg-success/10"
    case "alert":
      return "bg-destructive/10"
  }
}

export function NotificationsView({ onNavigate }: NotificationsViewProps) {
  const [notifications, setNotifications] = useState(initialNotifications)
  const [activeTab, setActiveTab] = useState<"all" | "unread">("all")

  const unreadCount = notifications.filter(n => !n.read).length
  const displayedNotifications = activeTab === "unread" 
    ? notifications.filter(n => !n.read) 
    : notifications

  const markAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id))
  }

  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Header */}
      <header className="bg-primary px-4 pb-4 pt-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onNavigate("dashboard")}
              className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground active:bg-primary-foreground/20 transition-colors"
            >
              <ArrowLeft className="size-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-primary-foreground">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-sm text-primary-foreground/70">{unreadCount} unread</p>
              )}
            </div>
          </div>
          <button 
            onClick={() => onNavigate("profile")}
            className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground active:bg-primary-foreground/20 transition-colors"
          >
            <Settings className="size-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab("all")}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "all"
                ? "bg-card text-primary"
                : "bg-primary-foreground/10 text-primary-foreground"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setActiveTab("unread")}
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === "unread"
                ? "bg-card text-primary"
                : "bg-primary-foreground/10 text-primary-foreground"
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </header>

      {/* Mark All Read Button */}
      {unreadCount > 0 && (
        <div className="px-4 py-3 flex justify-end">
          <button
            onClick={markAllAsRead}
            className="text-sm font-medium text-primary"
          >
            Mark all as read
          </button>
        </div>
      )}

      {/* Notifications List */}
      <div className="flex-1 px-4 pb-6">
        {displayedNotifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="size-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <Bell className="size-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">No notifications</p>
          </div>
        ) : (
          <div className="space-y-2">
            {displayedNotifications.map((notification) => (
              <Card 
                key={notification.id}
                className={`border-0 shadow-sm overflow-hidden ${!notification.read ? "bg-primary/5" : ""}`}
              >
                <CardContent className="p-0">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      markAsRead(notification.id)
                      if (notification.ticketId) {
                        onNavigate("ticketDetails")
                      }
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        markAsRead(notification.id)
                        if (notification.ticketId) {
                          onNavigate("ticketDetails")
                        }
                      }
                    }}
                    className="w-full p-4 text-left active:bg-muted transition-colors cursor-pointer"
                  >
                    <div className="flex gap-3">
                      <div className={`size-10 rounded-full ${getNotificationBg(notification.type)} flex items-center justify-center shrink-0`}>
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className={`text-sm ${!notification.read ? "font-semibold" : "font-medium"} text-foreground`}>
                            {notification.title}
                          </h3>
                          {!notification.read && (
                            <span className="size-2 rounded-full bg-primary shrink-0 mt-1.5" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">{notification.time}</p>
                      </div>
                      <span
                        role="button"
                        tabIndex={0}
                        aria-label="Delete notification"
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteNotification(notification.id)
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.stopPropagation()
                            deleteNotification(notification.id)
                          }
                        }}
                        className="size-8 rounded-full flex items-center justify-center text-muted-foreground active:bg-muted shrink-0 cursor-pointer"
                      >
                        <Trash2 className="size-4" />
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
