"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Camera, Upload, Play, ImageIcon, MapPin, Plug, X, CheckCircle } from "lucide-react"

interface JobDetails {
  ticketId: string
  branchName: string
  address: string
  category: string
  description: string
  status: "Assigned" | "In Progress" | "Completed"
}

const currentJob: JobDetails = {
  ticketId: "TKT-001",
  branchName: "Downtown Main Branch",
  address: "123 Financial District, Suite 100",
  category: "Electrical",
  description: "Faulty lighting in the main lobby area. Multiple fixtures flickering intermittently.",
  status: "Assigned",
}

export function TechnicianJobView() {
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

  const handleStartJob = () => {
    setJobStarted(true)
  }

  const clearPhoto = (setPhoto: (photo: string | null) => void) => {
    setPhoto(null)
  }

  return (
    <div className="min-h-screen bg-background p-4 md:hidden">
      <div className="mx-auto max-w-md space-y-4">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground">Technician Portal</h1>
          <p className="text-muted-foreground">Current Job Assignment</p>
        </div>

        {/* Job Details Card */}
        <Card className="border-border shadow-sm">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg font-semibold text-primary">
                {currentJob.ticketId}
              </CardTitle>
              <Badge
                className={
                  jobStarted
                    ? "bg-warning text-warning-foreground"
                    : "bg-primary text-primary-foreground"
                }
              >
                {jobStarted ? "In Progress" : currentJob.status}
              </Badge>
            </div>
            <CardDescription className="flex items-center gap-1 text-foreground font-medium">
              {currentJob.branchName}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4 mt-0.5 shrink-0 text-primary" />
              <span>{currentJob.address}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Plug className="size-4 text-primary" />
              <span className="font-medium text-foreground">{currentJob.category}</span>
            </div>
            <div className="rounded-lg bg-muted p-3 text-sm text-muted-foreground">
              <p className="font-medium text-foreground mb-1">Issue Description:</p>
              {currentJob.description}
            </div>
          </CardContent>
        </Card>

        {/* Start Job Button */}
        {!jobStarted && (
          <Button
            onClick={handleStartJob}
            className="w-full h-14 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <Play className="size-5 mr-2" />
            Start Job
          </Button>
        )}

        {/* Photo Upload Section - Only visible after job starts */}
        {jobStarted && (
          <div className="space-y-4">
            {/* Before Photo */}
            <Card className="border-border shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
                  <Camera className="size-5 text-primary" />
                  Before Photo
                </CardTitle>
                <CardDescription>
                  Capture the issue before starting repair
                </CardDescription>
              </CardHeader>
              <CardContent>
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
                      className="w-full h-48 object-cover rounded-lg border border-border"
                    />
                    <Button
                      variant="destructive"
                      size="icon-sm"
                      className="absolute top-2 right-2"
                      onClick={() => clearPhoto(setBeforePhoto)}
                    >
                      <X className="size-4" />
                    </Button>
                    <div className="absolute bottom-2 left-2">
                      <Badge className="bg-success text-success-foreground">
                        <CheckCircle className="size-3 mr-1" />
                        Uploaded
                      </Badge>
                    </div>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full h-32 border-dashed border-2 border-primary/30 hover:border-primary hover:bg-primary/5"
                    onClick={() => beforeInputRef.current?.click()}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className="rounded-full bg-primary/10 p-3">
                        <Upload className="size-6 text-primary" />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        Tap to upload or take photo
                      </span>
                    </div>
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* After Photo */}
            <Card className="border-border shadow-sm">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
                  <ImageIcon className="size-5 text-success" />
                  After Photo
                </CardTitle>
                <CardDescription>
                  Capture the completed repair work
                </CardDescription>
              </CardHeader>
              <CardContent>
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
                      className="w-full h-48 object-cover rounded-lg border border-border"
                    />
                    <Button
                      variant="destructive"
                      size="icon-sm"
                      className="absolute top-2 right-2"
                      onClick={() => clearPhoto(setAfterPhoto)}
                    >
                      <X className="size-4" />
                    </Button>
                    <div className="absolute bottom-2 left-2">
                      <Badge className="bg-success text-success-foreground">
                        <CheckCircle className="size-3 mr-1" />
                        Uploaded
                      </Badge>
                    </div>
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full h-32 border-dashed border-2 border-success/30 hover:border-success hover:bg-success/5"
                    onClick={() => afterInputRef.current?.click()}
                  >
                    <div className="flex flex-col items-center gap-2">
                      <div className="rounded-full bg-success/10 p-3">
                        <Upload className="size-6 text-success" />
                      </div>
                      <span className="text-sm text-muted-foreground">
                        Tap to upload or take photo
                      </span>
                    </div>
                  </Button>
                )}
              </CardContent>
            </Card>

            {/* Submit Button */}
            <Button
              className="w-full h-14 text-lg font-semibold bg-success text-success-foreground hover:bg-success/90"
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
