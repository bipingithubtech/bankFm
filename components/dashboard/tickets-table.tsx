"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Eye, Plug, Droplets, MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type TicketStatus = "Open" | "In Progress" | "Completed" | "Pending Review"
type IssueCategory = "Electrical" | "Plumbing"

interface Ticket {
  id: string
  branchName: string
  category: IssueCategory
  status: TicketStatus
  priority: "High" | "Medium" | "Low"
  createdAt: string
}

const tickets: Ticket[] = [
  {
    id: "TKT-001",
    branchName: "Downtown Main Branch",
    category: "Electrical",
    status: "Open",
    priority: "High",
    createdAt: "2026-03-18",
  },
  {
    id: "TKT-002",
    branchName: "Westside Financial Center",
    category: "Plumbing",
    status: "In Progress",
    priority: "Medium",
    createdAt: "2026-03-17",
  },
  {
    id: "TKT-003",
    branchName: "Harbor Point Branch",
    category: "Electrical",
    status: "Completed",
    priority: "Low",
    createdAt: "2026-03-16",
  },
  {
    id: "TKT-004",
    branchName: "Northgate Branch",
    category: "Plumbing",
    status: "Pending Review",
    priority: "Medium",
    createdAt: "2026-03-15",
  },
  {
    id: "TKT-005",
    branchName: "Central Business Hub",
    category: "Electrical",
    status: "Open",
    priority: "High",
    createdAt: "2026-03-14",
  },
  {
    id: "TKT-006",
    branchName: "Lakeside Branch",
    category: "Plumbing",
    status: "In Progress",
    priority: "Low",
    createdAt: "2026-03-13",
  },
]

function getStatusColor(status: TicketStatus) {
  switch (status) {
    case "Open":
      return "bg-primary text-primary-foreground"
    case "In Progress":
      return "bg-warning text-warning-foreground"
    case "Completed":
      return "bg-success text-success-foreground"
    case "Pending Review":
      return "bg-muted text-muted-foreground"
    default:
      return "bg-secondary text-secondary-foreground"
  }
}

function getCategoryIcon(category: IssueCategory) {
  return category === "Electrical" ? (
    <Plug className="size-4 text-primary" />
  ) : (
    <Droplets className="size-4 text-primary" />
  )
}

export function TicketsTable() {
  return (
    <Card className="border-border shadow-sm">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-xl font-semibold text-foreground">
              Active Tickets
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Manage and track facility maintenance requests
            </CardDescription>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            New Ticket
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="font-semibold text-foreground">Ticket ID</TableHead>
              <TableHead className="font-semibold text-foreground">Branch Name</TableHead>
              <TableHead className="font-semibold text-foreground">Issue Category</TableHead>
              <TableHead className="font-semibold text-foreground">Status</TableHead>
              <TableHead className="font-semibold text-foreground">Priority</TableHead>
              <TableHead className="text-right font-semibold text-foreground">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tickets.map((ticket) => (
              <TableRow key={ticket.id} className="border-border">
                <TableCell className="font-medium text-primary">{ticket.id}</TableCell>
                <TableCell className="text-foreground">{ticket.branchName}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(ticket.category)}
                    <span className="text-foreground">{ticket.category}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={getStatusColor(ticket.status)}>{ticket.status}</Badge>
                </TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={
                      ticket.priority === "High"
                        ? "border-destructive text-destructive"
                        : ticket.priority === "Medium"
                          ? "border-warning text-warning"
                          : "border-muted-foreground text-muted-foreground"
                    }
                  >
                    {ticket.priority}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon-sm" className="text-muted-foreground hover:text-foreground">
                        <MoreHorizontal className="size-4" />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="gap-2">
                        <Eye className="size-4" />
                        View Details
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
