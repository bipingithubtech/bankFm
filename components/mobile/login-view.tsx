"use client"

import { useState } from "react"
import { Building2, Eye, EyeOff, Lock, Mail, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"

export function LoginView() {
  const { login, isLoading } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [selectedRole, setSelectedRole] = useState<"technician" | "manager" | "admin" | null>(null)

  const demoAccounts = [
    {
      role: "technician" as const,
      label: "Technician",
      email: "tech@bankfm.com",
      password: "tech123",
      description: "Field technician with job management",
      color: "bg-blue-500",
    },
    {
      role: "manager" as const,
      label: "Manager",
      email: "manager@bankfm.com",
      password: "manager123",
      description: "Operations manager with team oversight",
      color: "bg-emerald-500",
    },
    {
      role: "admin" as const,
      label: "Admin",
      email: "admin@bankfm.com",
      password: "admin123",
      description: "Full system administration access",
      color: "bg-amber-500",
    },
  ]

  const handleDemoLogin = (account: typeof demoAccounts[0]) => {
    setEmail(account.email)
    setPassword(account.password)
    setSelectedRole(account.role)
    setError("")
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email || !password) {
      setError("Please enter email and password")
      return
    }

    const result = await login(email, password)
    if (!result.success) {
      setError(result.error || "Login failed")
    }
  }

  return (
    <div className="min-h-svh flex flex-col bg-gradient-to-b from-primary to-primary/90">
      {/* Safe area top */}
      <div className="h-[env(safe-area-inset-top)]" />

      {/* Header */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="size-20 rounded-2xl bg-card flex items-center justify-center shadow-lg mb-4">
            <Building2 className="size-10 text-primary" />
          </div>
          <h1 className="text-2xl font-bold text-primary-foreground">BankFM</h1>
          <p className="text-primary-foreground/80 text-sm mt-1">Facility Management System</p>
        </div>

        {/* Login Card */}
        <Card className="w-full max-w-sm shadow-xl border-0">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold text-foreground text-center mb-6">Sign In</h2>

            {/* Demo Account Selector */}
            <div className="mb-6">
              <p className="text-xs text-muted-foreground text-center mb-3">Quick login with demo account</p>
              <div className="grid grid-cols-3 gap-2">
                {demoAccounts.map((account) => (
                  <button
                    key={account.role}
                    type="button"
                    onClick={() => handleDemoLogin(account)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      selectedRole === account.role
                        ? "border-primary bg-primary/5"
                        : "border-border bg-card hover:border-primary/50"
                    }`}
                  >
                    <div className={`size-8 rounded-full ${account.color} mx-auto mb-2 flex items-center justify-center`}>
                      <span className="text-white text-xs font-bold">{account.label[0]}</span>
                    </div>
                    <p className="text-xs font-medium text-foreground">{account.label}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-card px-2 text-muted-foreground">or enter credentials</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Email Input */}
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12"
                  autoComplete="email"
                />
              </div>

              {/* Password Input */}
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
                <Input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 h-12"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
                </button>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-lg text-center">
                  {error}
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full h-12 text-base font-semibold"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="size-5 mr-2 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            {/* Forgot Password */}
            <button
              type="button"
              className="w-full text-center text-sm text-primary mt-4 hover:underline"
            >
              Forgot password?
            </button>
          </CardContent>
        </Card>

        {/* Demo Credentials Info */}
        <div className="mt-6 text-center">
          <p className="text-xs text-primary-foreground/60">Demo Mode - No real authentication</p>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 pb-6 text-center">
        <p className="text-xs text-primary-foreground/50">
          Version 1.0.0
        </p>
      </div>

      {/* Safe area bottom */}
      <div className="h-[env(safe-area-inset-bottom)] bg-primary/90" />
    </div>
  )
}
