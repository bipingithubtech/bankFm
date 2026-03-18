"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft,
  Camera,
  MapPin,
  Upload,
  X,
  ChevronDown
} from "lucide-react"
import type { ViewType } from "@/app/page"

interface CreateTicketViewProps {
  onNavigate: (view: ViewType) => void
}

const branches = [
  "Downtown Main Branch",
  "Westside Financial Center",
  "Harbor Point Branch",
  "Northgate Branch",
  "Central Business Hub",
  "Lakeside Branch",
]

const categories = [
  { value: "electrical", label: "Electrical" },
  { value: "plumbing", label: "Plumbing" },
  { value: "hvac", label: "HVAC" },
  { value: "structural", label: "Structural" },
  { value: "other", label: "Other" },
]

const priorities = [
  { value: "low", label: "Low", color: "bg-muted-foreground" },
  { value: "medium", label: "Medium", color: "bg-warning" },
  { value: "high", label: "High", color: "bg-destructive" },
]

export function CreateTicketView({ onNavigate }: CreateTicketViewProps) {
  const [selectedBranch, setSelectedBranch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedPriority, setSelectedPriority] = useState("medium")
  const [description, setDescription] = useState("")
  const [photos, setPhotos] = useState<string[]>([])
  const [showBranchPicker, setShowBranchPicker] = useState(false)
  const [showCategoryPicker, setShowCategoryPicker] = useState(false)

  const handlePhotoUpload = () => {
    // Simulate photo upload
    if (photos.length < 4) {
      setPhotos([...photos, `/placeholder-${photos.length + 1}.jpg`])
    }
  }

  const removePhoto = (index: number) => {
    setPhotos(photos.filter((_, i) => i !== index))
  }

  const isFormValid = selectedBranch && selectedCategory && description.length > 10

  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Header */}
      <header className="bg-primary px-4 pb-4 pt-4">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate("tickets")}
            className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground active:bg-primary-foreground/20 transition-colors"
          >
            <ArrowLeft className="size-5" />
          </button>
          <h1 className="text-xl font-bold text-primary-foreground">New Ticket</h1>
        </div>
      </header>

      <div className="flex-1 px-4 py-4 space-y-4 pb-24">
        {/* Branch Selection */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <label className="text-sm font-medium text-foreground mb-2 block">
              Branch Location <span className="text-destructive">*</span>
            </label>
            <button
              onClick={() => setShowBranchPicker(!showBranchPicker)}
              className="w-full flex items-center justify-between p-3 rounded-lg border border-input bg-background text-left"
            >
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-muted-foreground" />
                <span className={selectedBranch ? "text-foreground" : "text-muted-foreground"}>
                  {selectedBranch || "Select branch"}
                </span>
              </div>
              <ChevronDown className={`size-4 text-muted-foreground transition-transform ${showBranchPicker ? "rotate-180" : ""}`} />
            </button>
            {showBranchPicker && (
              <div className="mt-2 border border-input rounded-lg overflow-hidden">
                {branches.map((branch) => (
                  <button
                    key={branch}
                    onClick={() => {
                      setSelectedBranch(branch)
                      setShowBranchPicker(false)
                    }}
                    className={`w-full p-3 text-left text-sm border-b border-input last:border-b-0 ${
                      selectedBranch === branch ? "bg-primary/10 text-primary" : "text-foreground active:bg-muted"
                    }`}
                  >
                    {branch}
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Category Selection */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <label className="text-sm font-medium text-foreground mb-2 block">
              Issue Category <span className="text-destructive">*</span>
            </label>
            <button
              onClick={() => setShowCategoryPicker(!showCategoryPicker)}
              className="w-full flex items-center justify-between p-3 rounded-lg border border-input bg-background text-left"
            >
              <span className={selectedCategory ? "text-foreground" : "text-muted-foreground"}>
                {categories.find(c => c.value === selectedCategory)?.label || "Select category"}
              </span>
              <ChevronDown className={`size-4 text-muted-foreground transition-transform ${showCategoryPicker ? "rotate-180" : ""}`} />
            </button>
            {showCategoryPicker && (
              <div className="mt-2 border border-input rounded-lg overflow-hidden">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => {
                      setSelectedCategory(category.value)
                      setShowCategoryPicker(false)
                    }}
                    className={`w-full p-3 text-left text-sm border-b border-input last:border-b-0 ${
                      selectedCategory === category.value ? "bg-primary/10 text-primary" : "text-foreground active:bg-muted"
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Priority Selection */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <label className="text-sm font-medium text-foreground mb-3 block">Priority</label>
            <div className="flex gap-2">
              {priorities.map((priority) => (
                <button
                  key={priority.value}
                  onClick={() => setSelectedPriority(priority.value)}
                  className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-colors ${
                    selectedPriority === priority.value
                      ? `${priority.color} text-primary-foreground`
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {priority.label}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Description */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <label className="text-sm font-medium text-foreground mb-2 block">
              Description <span className="text-destructive">*</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue in detail..."
              rows={4}
              className="w-full p-3 rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <p className="text-xs text-muted-foreground mt-1">{description.length}/500 characters</p>
          </CardContent>
        </Card>

        {/* Photo Upload */}
        <Card className="border-0 shadow-sm">
          <CardContent className="p-4">
            <label className="text-sm font-medium text-foreground mb-3 block">
              Attach Photos (Optional)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {photos.map((photo, index) => (
                <div key={index} className="relative aspect-square rounded-lg bg-muted overflow-hidden">
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center">
                    <Camera className="size-6 text-primary" />
                  </div>
                  <button
                    onClick={() => removePhoto(index)}
                    className="absolute top-1 right-1 size-6 rounded-full bg-foreground/80 text-background flex items-center justify-center"
                  >
                    <X className="size-4" />
                  </button>
                </div>
              ))}
              {photos.length < 4 && (
                <button
                  onClick={handlePhotoUpload}
                  className="aspect-square rounded-lg border-2 border-dashed border-border flex flex-col items-center justify-center gap-1 text-muted-foreground active:bg-muted transition-colors"
                >
                  <Upload className="size-5" />
                  <span className="text-xs">Add</span>
                </button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Submit Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
        <Button 
          className="w-full bg-primary text-primary-foreground"
          disabled={!isFormValid}
          onClick={() => {
            // Submit logic
            onNavigate("tickets")
          }}
        >
          Submit Ticket
        </Button>
      </div>
    </div>
  )
}
