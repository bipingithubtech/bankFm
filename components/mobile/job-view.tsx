"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  ArrowLeft,
  MapPin, 
  Plug, 
  Camera,
  Upload,
  X, 
  CheckCircle,
  Play,
  Phone,
  Navigation
} from "lucide-react"

interface JobViewProps {
  onBack: () => void
}

const jobDetails = {
  ticketId: "TKT-001",
  branchName: "Downtown Main Branch",
  address: "123 Financial District, Suite 100",
  category: "Electrical",
  priority: "High",
  description: "Faulty lighting in the main lobby area. Multiple fixtures flickering intermittently. Safety concern for customers and staff.",
  contact: "John Smith",
  phone: "(555) 123-4567",
}

export function JobView({ onBack }: JobViewProps) {
  const [jobStarted, setJobStarted] = useState(false)
  const [beforePhoto, setBeforePhoto] = useState<string | null>(null)
  const [afterPhoto, setAfterPhoto] = useState<string | null>(null)
  const beforeInputRef = useRef<HTMLInputElement>(null)
  const afterInputRef = useRef<HTMLInputElement>(null)

  const handlePhotoUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
    setPhoto: (photo: string | null) => void
  ) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setPhoto(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <header className="bg-primary px-4 pb-4 pt-4">
        <div className="flex items-center gap-3 mb-3">
          <button 
            onClick={onBack}
            className="flex size-10 items-center justify-center rounded-full bg-card/10 text-primary-foreground active:bg-card/20 transition-colors"
          >
            <ArrowLeft className="size-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-primary-foreground">{jobDetails.ticketId}</h1>
            <p className="text-sm text-primary-foreground/70">Job Details</p>
          </div>
          <Badge className={`${jobStarted ? "bg-warning text-warning-foreground" : "bg-card text-primary"}`}>
            {jobStarted ? "In Progress" : "Assigned"}
          </Badge>
        </div>
      </header>

      <div className="flex-1 px-4 py-4 space-y-4">
        {/* Location Card */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground mb-3">{jobDetails.branchName}</h3>
            <div className="space-y-2">
              <div className="flex items-start gap-2 text-sm">
                <MapPin className="size-4 mt-0.5 text-primary shrink-0" />
                <span className="text-muted-foreground">{jobDetails.address}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Plug className="size-4 text-primary" />
                <span className="text-foreground">{jobDetails.category}</span>
                <Badge variant="outline" className="ml-auto border-destructive text-destructive text-xs">
                  {jobDetails.priority}
                </Badge>
              </div>
            </div>
            
            {/* Quick Actions */}
            <div className="flex gap-2 mt-4">
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => window.open(`tel:${jobDetails.phone}`)}
              >
                <Phone className="size-4 mr-2" />
                Call
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                className="flex-1"
                onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(jobDetails.address)}`)}
              >
                <Navigation className="size-4 mr-2" />
                Navigate
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Issue Description */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground mb-2">Issue Description</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {jobDetails.description}
            </p>
          </CardContent>
        </Card>

        {/* Start Job Button */}
        {!jobStarted && (
          <Button
            onClick={() => setJobStarted(true)}
            className="w-full h-14 text-lg font-semibold bg-primary text-primary-foreground"
            size="lg"
          >
            <Play className="size-5 mr-2" />
            Start Job
          </Button>
        )}

        {/* Photo Upload Section */}
        {jobStarted && (
          <div className="space-y-4">
            {/* Before Photo */}
            <Card className="border-0 shadow-sm overflow-hidden">
              <div className="flex items-center gap-2 bg-muted px-4 py-2">
                <Camera className="size-4 text-primary" />
                <span className="font-medium text-sm text-foreground">Before Photo</span>
                {beforePhoto && (
                  <Badge className="ml-auto bg-success text-success-foreground text-xs">
                    <CheckCircle className="size-3 mr-1" />
                    Done
                  </Badge>
                )}
              </div>
              <CardContent className="p-4">
                <input
                  ref={beforeInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(e) => handlePhotoUpload(e, setBeforePhoto)}
                />
                {beforePhoto ? (
                  <div className="relative">
                    <img
                      src={beforePhoto}
                      alt="Before"
                      className="w-full h-44 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => setBeforePhoto(null)}
                      className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-destructive text-destructive-foreground"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => beforeInputRef.current?.click()}
                    className="flex w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-primary/30 bg-primary/5 py-8 active:bg-primary/10 transition-colors"
                  >
                    <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
                      <Upload className="size-6 text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground">Tap to take photo</span>
                  </button>
                )}
              </CardContent>
            </Card>

            {/* After Photo */}
            <Card className="border-0 shadow-sm overflow-hidden">
              <div className="flex items-center gap-2 bg-muted px-4 py-2">
                <Camera className="size-4 text-success" />
                <span className="font-medium text-sm text-foreground">After Photo</span>
                {afterPhoto && (
                  <Badge className="ml-auto bg-success text-success-foreground text-xs">
                    <CheckCircle className="size-3 mr-1" />
                    Done
                  </Badge>
                )}
              </div>
              <CardContent className="p-4">
                <input
                  ref={afterInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  className="hidden"
                  onChange={(e) => handlePhotoUpload(e, setAfterPhoto)}
                />
                {afterPhoto ? (
                  <div className="relative">
                    <img
                      src={afterPhoto}
                      alt="After"
                      className="w-full h-44 object-cover rounded-lg"
                    />
                    <button
                      onClick={() => setAfterPhoto(null)}
                      className="absolute top-2 right-2 flex size-8 items-center justify-center rounded-full bg-destructive text-destructive-foreground"
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => afterInputRef.current?.click()}
                    className="flex w-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-success/30 bg-success/5 py-8 active:bg-success/10 transition-colors"
                  >
                    <div className="flex size-12 items-center justify-center rounded-full bg-success/10">
                      <Upload className="size-6 text-success" />
                    </div>
                    <span className="text-sm text-muted-foreground">Tap to take photo</span>
                  </button>
                )}
              </CardContent>
            </Card>

            {/* Complete Job Button */}
            <Button
              className="w-full h-14 text-lg font-semibold bg-success text-success-foreground"
              size="lg"
              disabled={!beforePhoto || !afterPhoto}
            >
              <CheckCircle className="size-5 mr-2" />
              Complete Job
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
