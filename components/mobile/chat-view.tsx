"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft,
  Send,
  Paperclip,
  Camera,
  Phone,
  MoreVertical,
  CheckCheck
} from "lucide-react"
import type { ViewType } from "@/app/page"

interface ChatViewProps {
  onNavigate: (view: ViewType) => void
}

interface Message {
  id: number
  text: string
  sender: "user" | "support"
  time: string
  read: boolean
}

const initialMessages: Message[] = [
  {
    id: 1,
    text: "Hello! How can I help you today?",
    sender: "support",
    time: "10:00 AM",
    read: true,
  },
  {
    id: 2,
    text: "Hi, I need help with ticket TKT-007. The branch manager is asking about the estimated arrival time.",
    sender: "user",
    time: "10:02 AM",
    read: true,
  },
  {
    id: 3,
    text: "Let me check the details for TKT-007. One moment please.",
    sender: "support",
    time: "10:03 AM",
    read: true,
  },
  {
    id: 4,
    text: "I can see that TKT-007 is assigned to you and is scheduled for today. Based on your current location and traffic conditions, you should arrive at Downtown Main Branch around 11:30 AM.",
    sender: "support",
    time: "10:05 AM",
    read: true,
  },
  {
    id: 5,
    text: "Great, thanks! Can you also let the branch manager know?",
    sender: "user",
    time: "10:06 AM",
    read: true,
  },
  {
    id: 6,
    text: "Of course! I've sent a notification to Sarah Johnson at Downtown Main Branch with your ETA. Is there anything else you need?",
    sender: "support",
    time: "10:07 AM",
    read: true,
  },
]

export function ChatView({ onNavigate }: ChatViewProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [newMessage, setNewMessage] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = () => {
    if (!newMessage.trim()) return

    const message: Message = {
      id: messages.length + 1,
      text: newMessage,
      sender: "user",
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      read: false,
    }

    setMessages([...messages, message])
    setNewMessage("")

    // Simulate support response
    setTimeout(() => {
      const response: Message = {
        id: messages.length + 2,
        text: "Thank you for your message. I'll look into this and get back to you shortly.",
        sender: "support",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        read: true,
      }
      setMessages((prev) => [...prev, response])
    }, 2000)
  }

  return (
    <div className="flex flex-col h-svh bg-background">
      {/* Header */}
      <header className="bg-primary px-4 py-3 flex items-center gap-3">
        <button 
          onClick={() => onNavigate("dashboard")}
          className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground active:bg-primary-foreground/20 transition-colors"
        >
          <ArrowLeft className="size-5" />
        </button>
        <div className="flex items-center gap-3 flex-1">
          <div className="relative">
            <div className="size-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <span className="text-sm font-bold text-primary-foreground">FM</span>
            </div>
            <span className="absolute bottom-0 right-0 size-3 rounded-full bg-success border-2 border-primary" />
          </div>
          <div className="flex-1">
            <h1 className="text-base font-semibold text-primary-foreground">FM Support</h1>
            <p className="text-xs text-primary-foreground/70">Online</p>
          </div>
        </div>
        <button className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground active:bg-primary-foreground/20 transition-colors">
          <Phone className="size-5" />
        </button>
        <button className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground active:bg-primary-foreground/20 transition-colors">
          <MoreVertical className="size-5" />
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-4">
          {/* Date Separator */}
          <div className="flex items-center justify-center">
            <span className="px-3 py-1 bg-muted rounded-full text-xs text-muted-foreground">Today</span>
          </div>

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${
                  message.sender === "user"
                    ? "bg-primary text-primary-foreground rounded-br-md"
                    : "bg-muted text-foreground rounded-bl-md"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
                <div className={`flex items-center justify-end gap-1 mt-1 ${
                  message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                }`}>
                  <span className="text-xs">{message.time}</span>
                  {message.sender === "user" && (
                    <CheckCheck className={`size-3.5 ${message.read ? "text-primary-foreground" : ""}`} />
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <div className="border-t border-border bg-card p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <div className="flex items-end gap-2">
          <button className="flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground active:bg-muted transition-colors">
            <Paperclip className="size-5" />
          </button>
          <button className="flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground active:bg-muted transition-colors">
            <Camera className="size-5" />
          </button>
          <div className="flex-1 relative">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  sendMessage()
                }
              }}
              placeholder="Type a message..."
              rows={1}
              className="w-full rounded-2xl border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50 max-h-24"
            />
          </div>
          <Button
            size="icon"
            className="size-10 shrink-0 rounded-full bg-primary text-primary-foreground"
            onClick={sendMessage}
            disabled={!newMessage.trim()}
          >
            <Send className="size-5" />
          </Button>
        </div>
      </div>
    </div>
  )
}
