"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  ArrowLeft,
  Scan,
  Flashlight,
  History,
  QrCode,
  Barcode,
  CheckCircle2,
  X,
  ChevronRight
} from "lucide-react"
import type { ViewType } from "@/app/page"

interface ScannerViewProps {
  onNavigate: (view: ViewType) => void
}

type ScanMode = "qr" | "barcode"

interface ScanResult {
  id: string
  type: string
  equipment: string
  location: string
  lastService: string
  status: "active" | "maintenance" | "retired"
}

const recentScans: ScanResult[] = [
  {
    id: "EQ-001",
    type: "HVAC Unit",
    equipment: "Carrier 24ACC636A003",
    location: "Downtown Main - Floor 2",
    lastService: "Feb 15, 2026",
    status: "active",
  },
  {
    id: "EQ-002",
    type: "Electrical Panel",
    equipment: "Square D QO130L200PG",
    location: "Westside Center - Basement",
    lastService: "Jan 28, 2026",
    status: "active",
  },
  {
    id: "EQ-003",
    type: "Water Heater",
    equipment: "Rheem G100-200",
    location: "Harbor Point - Utility Room",
    lastService: "Mar 01, 2026",
    status: "maintenance",
  },
]

export function ScannerView({ onNavigate }: ScannerViewProps) {
  const [scanMode, setScanMode] = useState<ScanMode>("qr")
  const [flashOn, setFlashOn] = useState(false)
  const [isScanning, setIsScanning] = useState(false)
  const [scanResult, setScanResult] = useState<ScanResult | null>(null)

  const handleScan = () => {
    setIsScanning(true)
    // Simulate scanning
    setTimeout(() => {
      setIsScanning(false)
      setScanResult(recentScans[0])
    }, 2000)
  }

  const closeScanResult = () => {
    setScanResult(null)
  }

  return (
    <div className="flex flex-col min-h-full bg-background">
      {/* Header */}
      <header className="bg-primary px-4 pb-4 pt-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => onNavigate("dashboard")}
              className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 text-primary-foreground active:bg-primary-foreground/20 transition-colors"
            >
              <ArrowLeft className="size-5" />
            </button>
            <h1 className="text-xl font-bold text-primary-foreground">Scanner</h1>
          </div>
          <button 
            onClick={() => setFlashOn(!flashOn)}
            className={`flex size-10 items-center justify-center rounded-full transition-colors ${
              flashOn 
                ? "bg-warning text-warning-foreground" 
                : "bg-primary-foreground/10 text-primary-foreground"
            }`}
          >
            <Flashlight className="size-5" />
          </button>
        </div>
      </header>

      {/* Scan Mode Toggle */}
      <div className="px-4 py-4">
        <div className="flex gap-2 p-1 bg-muted rounded-lg">
          <button
            onClick={() => setScanMode("qr")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-medium transition-colors ${
              scanMode === "qr"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground"
            }`}
          >
            <QrCode className="size-4" />
            QR Code
          </button>
          <button
            onClick={() => setScanMode("barcode")}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-sm font-medium transition-colors ${
              scanMode === "barcode"
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground"
            }`}
          >
            <Barcode className="size-4" />
            Barcode
          </button>
        </div>
      </div>

      {/* Scanner Area */}
      <div className="px-4">
        <div className="relative aspect-square bg-foreground/5 rounded-2xl overflow-hidden border-2 border-dashed border-primary/30">
          {/* Scanner Frame */}
          <div className="absolute inset-8 border-2 border-primary rounded-xl">
            {/* Corner markers */}
            <div className="absolute -top-0.5 -left-0.5 w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg" />
            <div className="absolute -top-0.5 -right-0.5 w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg" />
            <div className="absolute -bottom-0.5 -left-0.5 w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg" />
            <div className="absolute -bottom-0.5 -right-0.5 w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg" />
            
            {/* Scanning animation line */}
            {isScanning && (
              <div className="absolute left-0 right-0 h-0.5 bg-primary animate-scan" />
            )}
          </div>

          {/* Center icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            {scanMode === "qr" ? (
              <QrCode className="size-16 text-primary/30" />
            ) : (
              <Barcode className="size-16 text-primary/30" />
            )}
          </div>

          {/* Instructions */}
          <div className="absolute bottom-4 left-0 right-0 text-center">
            <p className="text-sm text-muted-foreground">
              {isScanning ? "Scanning..." : `Position ${scanMode === "qr" ? "QR code" : "barcode"} within frame`}
            </p>
          </div>
        </div>
      </div>

      {/* Scan Button */}
      <div className="px-4 py-6">
        <Button 
          className="w-full bg-primary text-primary-foreground py-6 text-base"
          onClick={handleScan}
          disabled={isScanning}
        >
          <Scan className="size-5 mr-2" />
          {isScanning ? "Scanning..." : "Tap to Scan"}
        </Button>
      </div>

      {/* Recent Scans */}
      <div className="flex-1 px-4 pb-6">
        <div className="flex items-center gap-2 mb-3">
          <History className="size-4 text-muted-foreground" />
          <h2 className="text-sm font-semibold text-muted-foreground">Recent Scans</h2>
        </div>
        <div className="space-y-2">
          {recentScans.map((scan) => (
            <Card key={scan.id} className="border-0 shadow-sm">
              <CardContent className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <QrCode className="size-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{scan.equipment}</p>
                    <p className="text-xs text-muted-foreground">{scan.location}</p>
                  </div>
                </div>
                <ChevronRight className="size-4 text-muted-foreground" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Scan Result Modal */}
      {scanResult && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-foreground/50">
          <div className="w-full bg-card rounded-t-3xl p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] animate-in slide-in-from-bottom duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-5 text-success" />
                <h3 className="font-semibold text-foreground">Equipment Found</h3>
              </div>
              <button 
                onClick={closeScanResult}
                className="size-8 rounded-full bg-muted flex items-center justify-center"
              >
                <X className="size-4 text-muted-foreground" />
              </button>
            </div>
            
            <Card className="border shadow-sm mb-4">
              <CardContent className="p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">ID</span>
                  <span className="text-sm font-medium text-foreground">{scanResult.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Type</span>
                  <span className="text-sm font-medium text-foreground">{scanResult.type}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Equipment</span>
                  <span className="text-sm font-medium text-foreground">{scanResult.equipment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Location</span>
                  <span className="text-sm font-medium text-foreground">{scanResult.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Last Service</span>
                  <span className="text-sm font-medium text-foreground">{scanResult.lastService}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Status</span>
                  <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                    scanResult.status === "active" 
                      ? "bg-success/10 text-success"
                      : scanResult.status === "maintenance"
                        ? "bg-warning/10 text-warning"
                        : "bg-muted text-muted-foreground"
                  }`}>
                    {scanResult.status.charAt(0).toUpperCase() + scanResult.status.slice(1)}
                  </span>
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={closeScanResult}
              >
                Close
              </Button>
              <Button 
                className="flex-1 bg-primary text-primary-foreground"
                onClick={() => {
                  closeScanResult()
                  onNavigate("createTicket")
                }}
              >
                Create Ticket
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* CSS for scan animation */}
      <style jsx>{`
        @keyframes scan {
          0%, 100% { top: 0; }
          50% { top: calc(100% - 2px); }
        }
        .animate-scan {
          animation: scan 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
