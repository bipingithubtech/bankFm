"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft,
  Plug,
  MapPin,
  Clock,
  User,
  MessageSquare,
  Phone,
  Navigation,
  ChevronRight,
  Calendar,
  AlertTriangle
} from "lucide-react"
import type { ViewType } from "@/app/page"

interface TicketDetailsViewProps {
  onNavigate: (view: ViewType) => void
  ticketId?: string
}

const ticketData = {
  id: "TKT-001",
  branch: "Downtown Main Branch",
  address: "123 Main Street, Suite 100, New York, NY 10001",
  category: "Electrical",
  status: "Open",
  priority: "High",
  createdAt: "March 18, 2026 at 9:30 AM",
  description: "The main lobby lighting system is experiencing intermittent failures. Multiple fluorescent tubes are flickering, and two overhead fixtures have completely stopped working. This is affecting customer experience during peak hours.",
  reporter: "Sarah Johnson",
  reporterRole: "Branch Manager",
  assignedTo: "John Smith",
  estimatedTime: "2-3 hours",
}

const activityLog = [
  { time: "9:30 AM", action: "Ticket created", user: "Sarah Johnson" },
  { time: "9:45 AM", action: "Assigned to John Smith", user: "System" },
  { time: "10:00 AM", action: "Technician notified", user: "System" },
]

export function TicketDetailsView({ onNavigate }: TicketDetailsViewProps) {
  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Header */}
      <header className="bg-primary px-4 pb-4 pt-4">
        <div className="flex items-center gap-3 mb-2">
          <button 
            onClick={() => onNavigate("tickets")}
            className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground active:bg-primary-foreground/20 transition-colors"
          >
            <ArrowLeft className="size-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-xl font-bold text-primary-foreground">{ticketData.id}</h1>
            <p className="text-sm text-primary-foreground/70">Ticket Details</p>
          </div>
          <Badge className="bg-destructive text-destructive-foreground">
            {ticketData.status}
          </Badge>
        </div>
      </header>

      <div className="flex-1 px-4 py-4 space-y-4 pb-24">
        {/* Location Card */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-start gap-3 mb-4">
              <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="size-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{ticketData.branch}</h3>
                <p className="text-sm text-muted-foreground mt-0.5">{ticketData.address}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" size="sm">
                <Phone className="size-4 mr-2" />
                Call Branch
              </Button>
              <Button variant="outline" className="flex-1" size="sm">
                <Navigation className="size-4 mr-2" />
                Navigate
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Issue Details */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground mb-3">Issue Details</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <Plug className="size-4 text-primary" />
                  <span className="text-muted-foreground">Category:</span>
                  <span className="font-medium text-foreground">{ticketData.category}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <AlertTriangle className="size-4 text-destructive" />
                  <span className="text-muted-foreground">Priority:</span>
                  <Badge variant="destructive" className="text-xs">{ticketData.priority}</Badge>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="size-4 text-primary" />
                  <span className="text-muted-foreground">Est. Time:</span>
                  <span className="font-medium text-foreground">{ticketData.estimatedTime}</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="size-4 text-primary" />
                  <span className="text-muted-foreground">Created:</span>
                  <span className="font-medium text-foreground">{ticketData.createdAt}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground mb-2">Description</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{ticketData.description}</p>
          </CardContent>
        </Card>

        {/* Reporter Info */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground mb-3">Reported By</h3>
            <div className="flex items-center gap-3">
              <div className="size-12 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="size-6 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{ticketData.reporter}</p>
                <p className="text-sm text-muted-foreground">{ticketData.reporterRole}</p>
              </div>
              <Button size="icon" variant="outline">
                <MessageSquare className="size-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Activity Log */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-foreground">Activity Log</h3>
              <button className="text-sm text-primary font-medium flex items-center gap-1">
                View All <ChevronRight className="size-4" />
              </button>
            </div>
            <div className="space-y-3">
              {activityLog.map((activity, index) => (
                <div key={index} className="flex gap-3 text-sm">
                  <span className="text-muted-foreground shrink-0 w-16">{activity.time}</span>
                  <div>
                    <p className="text-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">by {activity.user}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Action Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <div className="flex gap-3">
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => onNavigate("chat")}
          >
            <MessageSquare className="size-4 mr-2" />
            Message
          </Button>
          <Button 
            className="flex-1 bg-primary text-primary-foreground"
            onClick={() => onNavigate("job")}
          >
            Start Job
          </Button>
        </div>
      </div>
    </div>
  )
}
