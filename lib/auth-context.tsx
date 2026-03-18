"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type UserRole = "technician" | "manager" | "admin"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  phone?: string
  employeeId: string
  department?: string
  branch?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Demo users for different roles
const DEMO_USERS: Record<string, { password: string; user: User }> = {
  "tech@bankfm.com": {
    password: "tech123",
    user: {
      id: "1",
      name: "John Smith",
      email: "tech@bankfm.com",
      role: "technician",
      phone: "+1 (555) 123-4567",
      employeeId: "TEC-001",
      department: "Field Services",
      branch: "Downtown Branch",
    },
  },
  "manager@bankfm.com": {
    password: "manager123",
    user: {
      id: "2",
      name: "Sarah Johnson",
      email: "manager@bankfm.com",
      role: "manager",
      phone: "+1 (555) 234-5678",
      employeeId: "MGR-001",
      department: "Operations",
    },
  },
  "admin@bankfm.com": {
    password: "admin123",
    user: {
      id: "3",
      name: "Michael Chen",
      email: "admin@bankfm.com",
      role: "admin",
      phone: "+1 (555) 345-6789",
      employeeId: "ADM-001",
      department: "IT Administration",
    },
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored session
    const storedUser = localStorage.getItem("bankfm_user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch {
        localStorage.removeItem("bankfm_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    const normalizedEmail = email.toLowerCase().trim()
    const demoUser = DEMO_USERS[normalizedEmail]
    
    if (!demoUser) {
      setIsLoading(false)
      return { success: false, error: "User not found" }
    }
    
    if (demoUser.password !== password) {
      setIsLoading(false)
      return { success: false, error: "Invalid password" }
    }
    
    setUser(demoUser.user)
    localStorage.setItem("bankfm_user", JSON.stringify(demoUser.user))
    setIsLoading(false)
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("bankfm_user")
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

// Role-based permission helpers
export function hasPermission(role: UserRole, permission: string): boolean {
  const permissions: Record<UserRole, string[]> = {
    technician: ["view_assigned_tickets", "update_ticket_status", "upload_photos", "view_branches", "chat"],
    manager: [
      "view_assigned_tickets",
      "update_ticket_status",
      "upload_photos",
      "view_branches",
      "chat",
      "view_all_tickets",
      "assign_tickets",
      "view_reports",
      "manage_technicians",
    ],
    admin: [
      "view_assigned_tickets",
      "update_ticket_status",
      "upload_photos",
      "view_branches",
      "chat",
      "view_all_tickets",
      "assign_tickets",
      "view_reports",
      "manage_technicians",
      "manage_users",
      "manage_branches",
      "system_settings",
      "view_audit_logs",
    ],
  }
  
  return permissions[role]?.includes(permission) ?? false
}
