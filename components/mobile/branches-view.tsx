"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft,
  Search,
  MapPin,
  Phone,
  Navigation,
  Clock,
  Users,
  ChevronRight
} from "lucide-react"
import type { ViewType } from "@/app/page"

interface BranchesViewProps {
  onNavigate: (view: ViewType) => void
}

const branches = [
  {
    id: 1,
    name: "Downtown Main Branch",
    address: "123 Main Street, Suite 100",
    city: "New York, NY 10001",
    phone: "+1 (555) 123-4567",
    hours: "Mon-Fri: 9AM-5PM",
    manager: "Sarah Johnson",
    openTickets: 3,
    distance: "0.5 mi",
  },
  {
    id: 2,
    name: "Westside Financial Center",
    address: "456 West Avenue, Floor 2",
    city: "New York, NY 10002",
    phone: "+1 (555) 234-5678",
    hours: "Mon-Fri: 8AM-6PM",
    manager: "Michael Chen",
    openTickets: 1,
    distance: "1.2 mi",
  },
  {
    id: 3,
    name: "Harbor Point Branch",
    address: "789 Harbor Drive",
    city: "New York, NY 10003",
    phone: "+1 (555) 345-6789",
    hours: "Mon-Sat: 9AM-4PM",
    manager: "Emily Davis",
    openTickets: 0,
    distance: "2.8 mi",
  },
  {
    id: 4,
    name: "Northgate Branch",
    address: "321 North Boulevard",
    city: "New York, NY 10004",
    phone: "+1 (555) 456-7890",
    hours: "Mon-Fri: 9AM-5PM",
    manager: "Robert Wilson",
    openTickets: 2,
    distance: "3.5 mi",
  },
  {
    id: 5,
    name: "Central Business Hub",
    address: "555 Central Plaza",
    city: "New York, NY 10005",
    phone: "+1 (555) 567-8901",
    hours: "Mon-Fri: 7AM-7PM",
    manager: "Lisa Anderson",
    openTickets: 4,
    distance: "4.1 mi",
  },
  {
    id: 6,
    name: "Lakeside Branch",
    address: "888 Lake View Road",
    city: "New York, NY 10006",
    phone: "+1 (555) 678-9012",
    hours: "Mon-Fri: 9AM-5PM",
    manager: "David Thompson",
    openTickets: 1,
    distance: "5.7 mi",
  },
]

export function BranchesView({ onNavigate }: BranchesViewProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedBranch, setSelectedBranch] = useState<number | null>(null)

  const filteredBranches = branches.filter(branch =>
    branch.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    branch.address.toLowerCase().includes(searchQuery.toLowerCase())
  )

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
          <h1 className="text-xl font-bold text-primary-foreground">Branch Directory</h1>
        </div>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search branches..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg bg-card py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>
      </header>

      {/* Branch List */}
      <div className="flex-1 px-4 py-4 pb-6">
        <p className="text-sm text-muted-foreground mb-3">{filteredBranches.length} branches found</p>
        <div className="space-y-3">
          {filteredBranches.map((branch) => (
            <Card 
              key={branch.id}
              className="border-0 shadow-sm overflow-hidden"
            >
              <CardContent className="p-0">
                <button
                  onClick={() => setSelectedBranch(selectedBranch === branch.id ? null : branch.id)}
                  className="w-full p-4 text-left active:bg-muted transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-foreground">{branch.name}</h3>
                        {branch.openTickets > 0 && (
                          <span className="size-5 rounded-full bg-destructive text-destructive-foreground text-xs flex items-center justify-center font-medium">
                            {branch.openTickets}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{branch.address}</p>
                      <p className="text-sm text-muted-foreground">{branch.city}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="text-xs text-primary font-medium">{branch.distance}</span>
                      <ChevronRight className={`size-5 text-muted-foreground transition-transform ${selectedBranch === branch.id ? "rotate-90" : ""}`} />
                    </div>
                  </div>
                </button>

                {/* Expanded Details */}
                {selectedBranch === branch.id && (
                  <div className="border-t border-border px-4 py-3 bg-muted/30">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="size-4 text-primary" />
                        <span className="text-muted-foreground">{branch.hours}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="size-4 text-primary" />
                        <span className="text-muted-foreground">Manager: {branch.manager}</span>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={(e) => {
                            e.stopPropagation()
                            window.open(`tel:${branch.phone}`)
                          }}
                        >
                          <Phone className="size-4 mr-1" />
                          Call
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={(e) => {
                            e.stopPropagation()
                          }}
                        >
                          <Navigation className="size-4 mr-1" />
                          Directions
                        </Button>
                        <Button 
                          size="sm" 
                          className="flex-1 bg-primary text-primary-foreground"
                          onClick={(e) => {
                            e.stopPropagation()
                            onNavigate("tickets")
                          }}
                        >
                          <MapPin className="size-4 mr-1" />
                          Tickets
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
