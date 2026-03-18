"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  ChevronRight, 
  Plug, 
  Droplets, 
  Search,
  Filter,
  Plus
} from "lucide-react"
import type { ViewType } from "@/app/page"

interface TicketsViewProps {
  onNavigate: (view: ViewType) => void
}

type StatusFilter = "All" | "Open" | "In Progress" | "Completed"

const tickets = [
  {
    id: "TKT-001",
    branch: "Downtown Main Branch",
    category: "Electrical" as const,
    status: "Open" as const,
    priority: "High" as const,
    date: "Today",
    description: "Faulty lighting in main lobby",
  },
  {
    id: "TKT-002",
    branch: "Westside Financial Center",
    category: "Plumbing" as const,
    status: "In Progress" as const,
    priority: "Medium" as const,
    date: "Yesterday",
    description: "Leaking faucet in restroom",
  },
  {
    id: "TKT-003",
    branch: "Harbor Point Branch",
    category: "Electrical" as const,
    status: "Completed" as const,
    priority: "Low" as const,
    date: "Mar 16",
    description: "Power outlet not working",
  },
  {
    id: "TKT-004",
    branch: "Northgate Branch",
    category: "Plumbing" as const,
    status: "Open" as const,
    priority: "High" as const,
    date: "Mar 15",
    description: "Water heater malfunction",
  },
  {
    id: "TKT-005",
    branch: "Central Business Hub",
    category: "Electrical" as const,
    status: "In Progress" as const,
    priority: "Medium" as const,
    date: "Mar 14",
    description: "Circuit breaker issues",
  },
  {
    id: "TKT-006",
    branch: "Lakeside Branch",
    category: "Plumbing" as const,
    status: "Completed" as const,
    priority: "Low" as const,
    date: "Mar 13",
    description: "Drain clog in kitchen",
  },
]

const statusFilters: StatusFilter[] = ["All", "Open", "In Progress", "Completed"]

export function TicketsView({ onNavigate }: TicketsViewProps) {
  const [activeFilter, setActiveFilter] = useState<StatusFilter>("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredTickets = tickets.filter(ticket => {
    const matchesFilter = activeFilter === "All" || ticket.status === activeFilter
    const matchesSearch = searchQuery === "" || 
      ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.branch.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ticket.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="flex flex-col">
      {/* Header */}
      <header className="bg-primary px-4 pb-4 pt-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-primary-foreground">Tickets</h1>
          <Button 
            size="sm" 
            variant="secondary"
            className="bg-card text-primary hover:bg-card/90"
            onClick={() => onNavigate("createTicket")}
          >
            <Plus className="size-4 mr-1" />
            New
          </Button>
        </div>
        
        {/* Search Bar */}
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search tickets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <Button 
            size="icon" 
            variant="secondary"
            className="bg-card text-primary shrink-0"
          >
            <Filter className="size-4" />
          </Button>
        </div>
      </header>

      {/* Status Filter Pills */}
      <div className="flex gap-2 overflow-x-auto px-4 py-3 scrollbar-hide">
        {statusFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              activeFilter === filter
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Tickets List */}
      <div className="flex-1 px-4 pb-6">
        <div className="space-y-3">
          {filteredTickets.map((ticket) => (
            <Card 
              key={ticket.id}
              className="border-0 shadow-sm active:bg-muted transition-colors cursor-pointer overflow-hidden"
              onClick={() => onNavigate("ticketDetails")}
            >
              <CardContent className="p-0">
                <div className="flex">
                  {/* Priority Indicator */}
                  <div 
                    className={`w-1 shrink-0 ${
                      ticket.priority === "High"
                        ? "bg-destructive"
                        : ticket.priority === "Medium"
                          ? "bg-warning"
                          : "bg-muted-foreground/30"
                    }`}
                  />
                  <div className="flex flex-1 items-center justify-between p-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-primary">{ticket.id}</span>
                        <div className="flex items-center gap-1">
                          {ticket.category === "Electrical" ? (
                            <Plug className="size-3.5 text-primary" />
                          ) : (
                            <Droplets className="size-3.5 text-primary" />
                          )}
                          <span className="text-xs text-muted-foreground">{ticket.category}</span>
                        </div>
                      </div>
                      <p className="text-sm font-medium text-foreground truncate">{ticket.branch}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 truncate">{ticket.description}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2 ml-3 shrink-0">
                      <Badge
                        className={`text-xs ${
                          ticket.status === "Open"
                            ? "bg-destructive text-destructive-foreground"
                            : ticket.status === "In Progress"
                              ? "bg-warning text-warning-foreground"
                              : "bg-success text-success-foreground"
                        }`}
                      >
                        {ticket.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{ticket.date}</span>
                    </div>
                    <ChevronRight className="size-5 text-muted-foreground ml-2 shrink-0" />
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
