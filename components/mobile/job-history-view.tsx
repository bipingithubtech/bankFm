"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft,
  Search,
  Calendar,
  Clock,
  Star,
  Plug,
  Droplets,
  CheckCircle2,
  Image,
  ChevronRight
} from "lucide-react"
import type { ViewType } from "@/app/page"

interface JobHistoryViewProps {
  onNavigate: (view: ViewType) => void
}

type FilterPeriod = "all" | "week" | "month" | "year"

const completedJobs = [
  {
    id: "TKT-003",
    branch: "Harbor Point Branch",
    category: "Electrical" as const,
    completedAt: "Mar 18, 2026",
    duration: "2h 15min",
    rating: 5,
    hasPhotos: true,
    description: "Replaced faulty circuit breaker in server room",
  },
  {
    id: "TKT-006",
    branch: "Lakeside Branch",
    category: "Plumbing" as const,
    completedAt: "Mar 17, 2026",
    duration: "1h 30min",
    rating: 5,
    hasPhotos: true,
    description: "Fixed leaking pipe under main sink",
  },
  {
    id: "TKT-009",
    branch: "Downtown Main Branch",
    category: "Electrical" as const,
    completedAt: "Mar 15, 2026",
    duration: "3h 00min",
    rating: 4,
    hasPhotos: true,
    description: "Installed new LED lighting system in lobby",
  },
  {
    id: "TKT-012",
    branch: "Central Business Hub",
    category: "Plumbing" as const,
    completedAt: "Mar 14, 2026",
    duration: "45min",
    rating: 5,
    hasPhotos: false,
    description: "Cleared drain blockage in restroom",
  },
  {
    id: "TKT-015",
    branch: "Northgate Branch",
    category: "Electrical" as const,
    completedAt: "Mar 12, 2026",
    duration: "4h 30min",
    rating: 5,
    hasPhotos: true,
    description: "Complete rewiring of ATM power supply",
  },
  {
    id: "TKT-018",
    branch: "Westside Financial Center",
    category: "Plumbing" as const,
    completedAt: "Mar 10, 2026",
    duration: "2h 00min",
    rating: 4,
    hasPhotos: true,
    description: "Replaced water heater thermostat",
  },
]

const filterOptions: { value: FilterPeriod; label: string }[] = [
  { value: "all", label: "All Time" },
  { value: "week", label: "This Week" },
  { value: "month", label: "This Month" },
  { value: "year", label: "This Year" },
]

export function JobHistoryView({ onNavigate }: JobHistoryViewProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState<FilterPeriod>("all")

  const filteredJobs = completedJobs.filter(job =>
    job.branch.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    job.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // Stats
  const totalJobs = completedJobs.length
  const avgRating = (completedJobs.reduce((acc, job) => acc + job.rating, 0) / totalJobs).toFixed(1)
  const totalHours = "14h 30min"

  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Header */}
      <header className="bg-primary px-4 pb-4 pt-4">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={() => onNavigate("dashboard")}
            className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground active:bg-primary-foreground/20 transition-colors"
          >
            <ArrowLeft className="size-5" />
          </button>
          <h1 className="text-xl font-bold text-primary-foreground">Job History</h1>
        </div>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search completed jobs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </header>

      {/* Stats Summary */}
      <div className="px-4 -mt-2">
        <Card className="border-0 shadow-md">
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-primary">{totalJobs}</p>
                <p className="text-xs text-muted-foreground">Jobs Done</p>
              </div>
              <div>
                <div className="flex items-center justify-center gap-1">
                  <p className="text-2xl font-bold text-primary">{avgRating}</p>
                  <Star className="size-4 fill-warning text-warning" />
                </div>
                <p className="text-xs text-muted-foreground">Avg Rating</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">{totalHours}</p>
                <p className="text-xs text-muted-foreground">Total Time</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2 overflow-x-auto px-4 py-4 scrollbar-hide">
        {filterOptions.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setActiveFilter(filter.value)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              activeFilter === filter.value
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Jobs List */}
      <div className="flex-1 px-4 pb-6">
        <div className="space-y-3">
          {filteredJobs.map((job) => (
            <Card 
              key={job.id}
              className="border-0 shadow-sm active:bg-muted transition-colors cursor-pointer"
              onClick={() => onNavigate("ticketDetails")}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-primary">{job.id}</span>
                    <Badge variant="secondary" className="text-xs">
                      {job.category === "Electrical" ? (
                        <Plug className="size-3 mr-1" />
                      ) : (
                        <Droplets className="size-3 mr-1" />
                      )}
                      {job.category}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`size-3.5 ${i < job.rating ? "fill-warning text-warning" : "text-muted"}`} 
                      />
                    ))}
                  </div>
                </div>
                <p className="text-sm font-medium text-foreground">{job.branch}</p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-1">{job.description}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="size-3.5" />
                      {job.completedAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="size-3.5" />
                      {job.duration}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {job.hasPhotos && (
                      <span className="flex items-center gap-1 text-xs text-primary">
                        <Image className="size-3.5" />
                        Photos
                      </span>
                    )}
                    <ChevronRight className="size-4 text-muted-foreground" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
