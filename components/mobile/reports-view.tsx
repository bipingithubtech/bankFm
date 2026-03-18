"use client"

import { Card, CardContent } from "@/components/ui/card"
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  CheckCircle2,
  Plug,
  Droplets
} from "lucide-react"

const summaryStats = [
  { label: "Avg Resolution", value: "4.2h", icon: Clock, trend: "-12%" },
  { label: "Completion Rate", value: "94%", icon: TrendingUp, trend: "+3%" },
]

const categoryStats = [
  { category: "Electrical", total: 14, completed: 12, icon: Plug },
  { category: "Plumbing", total: 10, completed: 8, icon: Droplets },
]

const weeklyData = [
  { day: "Mon", count: 4 },
  { day: "Tue", count: 6 },
  { day: "Wed", count: 3 },
  { day: "Thu", count: 8 },
  { day: "Fri", count: 5 },
  { day: "Sat", count: 2 },
  { day: "Sun", count: 1 },
]

const maxCount = Math.max(...weeklyData.map(d => d.count))

export function ReportsView() {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="bg-primary px-4 pb-4 pt-4">
        <h1 className="text-xl font-bold text-primary-foreground">Reports</h1>
        <p className="text-sm text-primary-foreground/70">This Month Overview</p>
      </header>

      <div className="px-4 py-4 space-y-4">
        {/* Summary Stats */}
        <div className="grid grid-cols-2 gap-3">
          {summaryStats.map((stat) => (
            <Card key={stat.label} className="border-0 shadow-sm">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex size-8 items-center justify-center rounded-full bg-primary/10">
                    <stat.icon className="size-4 text-primary" />
                  </div>
                  <span className="text-xs font-medium text-success">{stat.trend}</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Weekly Chart */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="size-5 text-primary" />
              <h3 className="font-semibold text-foreground">Weekly Tickets</h3>
            </div>
            <div className="flex items-end justify-between gap-2 h-32">
              {weeklyData.map((day) => (
                <div key={day.day} className="flex flex-1 flex-col items-center gap-2">
                  <div 
                    className="w-full rounded-t-md bg-primary transition-all"
                    style={{ height: `${(day.count / maxCount) * 100}%` }}
                  />
                  <span className="text-xs text-muted-foreground">{day.day}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground mb-4">By Category</h3>
            <div className="space-y-4">
              {categoryStats.map((cat) => (
                <div key={cat.category}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <cat.icon className="size-4 text-primary" />
                      <span className="text-sm font-medium text-foreground">{cat.category}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <CheckCircle2 className="size-3 text-success" />
                      {cat.completed}/{cat.total}
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-primary transition-all"
                      style={{ width: `${(cat.completed / cat.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
