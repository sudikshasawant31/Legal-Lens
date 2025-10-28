"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Camera, Zap, AlertTriangle, CheckCircle, X, Volume2, ArrowLeft, Wifi, Battery, Signal } from "lucide-react"

export default function ARScanner() {
  const [isScanning, setIsScanning] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const [selectedClause, setSelectedClause] = useState<string | null>(null)

  const startScanning = () => {
    setIsScanning(true)
    setTimeout(() => {
      setIsScanning(false)
      setShowResults(true)
    }, 3000)
  }

  const clauseExplanations = {
    risky: {
      title: "High Risk Clause Detected",
      text: "Late fee ₹500/day",
      explanation:
        "This daily late fee is unusually high and could result in significant penalties. Standard late fees are typically 3-5% of monthly rent.",
      hindi: "यह दैनिक विलंब शुल्क असामान्य रूप से अधिक है और इसके परिणामस्वरूप महत्वपूर्ण जुर्माना हो सकता है।",
      risk: "high",
    },
    safe: {
      title: "Standard Clause",
      text: "30-day notice period",
      explanation:
        "This is a standard notice period that protects both tenant and landlord rights. It provides adequate time for both parties to make arrangements.",
      hindi: "यह एक मानक नोटिस अवधि है जो किरायेदार और मकान मालिक दोनों के अधिकारों की रक्षा करती है।",
      risk: "low",
    },
  }

  return (
    <div className="h-screen bg-black overflow-hidden relative">
      {/* Mobile Status Bar */}
      <div className="absolute top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-2 text-white text-sm">
        <div className="flex items-center space-x-1">
          <span className="font-medium">9:41</span>
        </div>
        <div className="flex items-center space-x-1">
          <Signal className="h-4 w-4" />
          <Wifi className="h-4 w-4" />
          <Battery className="h-4 w-4" />
          <span className="text-xs">100%</span>
        </div>
      </div>

      {!showResults ? (
        /* Mobile Camera Interface */
        <div className="relative h-full bg-black">
          {/* Camera Viewfinder */}
          <div className="absolute inset-0">
            {/* Simulated camera feed */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900"></div>

            {/* Document scanning overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-80 h-96 border-2 border-white/70 rounded-lg relative">
                {/* Corner guides */}
                <div className="absolute -top-2 -left-2 w-6 h-6 border-l-2 border-t-2 border-white"></div>
                <div className="absolute -top-2 -right-2 w-6 h-6 border-r-2 border-t-2 border-white"></div>
                <div className="absolute -bottom-2 -left-2 w-6 h-6 border-l-2 border-b-2 border-white"></div>
                <div className="absolute -bottom-2 -right-2 w-6 h-6 border-r-2 border-b-2 border-white"></div>

                {/* Document content simulation */}
                <div className="p-4 text-white/80 text-xs space-y-2">
                  <div className="text-center font-bold">RENTAL AGREEMENT</div>
                  <div className="space-y-1">
                    <div className="h-2 bg-white/20 rounded"></div>
                    <div className="h-2 bg-white/20 rounded w-3/4"></div>
                    <div className="h-2 bg-red-500/60 rounded w-2/3"></div>
                    <div className="h-2 bg-white/20 rounded"></div>
                    <div className="h-2 bg-green-500/60 rounded w-1/2"></div>
                  </div>
                </div>

                {isScanning && (
                  <div className="absolute inset-0 bg-primary/20 rounded-lg flex items-center justify-center">
                    <div className="text-center text-white">
                      <Zap className="h-12 w-12 mx-auto animate-pulse text-primary mb-2" />
                      <p className="text-sm font-medium">Scanning...</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Camera Controls */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/80 backdrop-blur-sm">
            <div className="flex items-center justify-between px-8 py-6">
              <Button variant="ghost" size="sm" className="text-white">
                <ArrowLeft className="h-5 w-5" />
              </Button>

              <Button
                size="lg"
                onClick={startScanning}
                disabled={isScanning}
                className="h-20 w-20 rounded-full bg-white hover:bg-white/90 text-black"
              >
                <Camera className="h-8 w-8" />
              </Button>

              <div className="w-8"></div>
            </div>

            <div className="text-center pb-4">
              <p className="text-white/80 text-sm">
                {!isScanning ? "Position document in frame" : "Analyzing document..."}
              </p>
            </div>
          </div>

          {/* Scanning indicator */}
          {isScanning && (
            <div className="absolute top-20 left-4 right-4">
              <div className="bg-black/60 backdrop-blur-sm rounded-lg p-3 text-white text-center">
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-primary rounded-full animate-bounce"
                    style={{ animationDelay: "0.1s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-primary rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                </div>
                <p className="text-sm mt-2">AI analyzing clauses...</p>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Mobile Results Screen */
        <div className="h-full bg-background overflow-y-auto">
          {/* Mobile Header */}
          <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b px-4 py-3 mt-8">
            <div className="flex items-center justify-between">
              <Button variant="ghost" size="sm" onClick={() => setShowResults(false)}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Scan Again
              </Button>
              <h1 className="font-semibold">Analysis Results</h1>
              <Badge variant="secondary" className="text-xs">
                Complete
              </Badge>
            </div>
          </div>

          <div className="p-4 space-y-4">
            {/* Quick Summary Cards */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="border-destructive/30 bg-destructive/5">
                <CardContent className="p-3 text-center">
                  <AlertTriangle className="h-6 w-6 mx-auto mb-1 text-destructive" />
                  <div className="text-lg font-bold text-destructive">1</div>
                  <p className="text-xs text-destructive">High Risk</p>
                </CardContent>
              </Card>

              <Card className="border-secondary/30 bg-secondary/5">
                <CardContent className="p-3 text-center">
                  <CheckCircle className="h-6 w-6 mx-auto mb-1 text-secondary" />
                  <div className="text-lg font-bold text-secondary">1</div>
                  <p className="text-xs text-secondary">Standard</p>
                </CardContent>
              </Card>
            </div>

            {/* Document Analysis */}
            <Card>
              <CardContent className="p-4">
                <h3 className="font-semibold mb-3">Detected Clauses</h3>
                <div className="space-y-3">
                  <div
                    className="p-3 rounded-lg bg-destructive/10 border border-destructive/20 cursor-pointer"
                    onClick={() => setSelectedClause("risky")}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-destructive text-sm">Late fee: ₹500/day</p>
                        <p className="text-xs text-muted-foreground">Tap for explanation</p>
                      </div>
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                    </div>
                  </div>

                  <div
                    className="p-3 rounded-lg bg-secondary/10 border border-secondary/20 cursor-pointer"
                    onClick={() => setSelectedClause("safe")}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-secondary text-sm">30-day notice period</p>
                        <p className="text-xs text-muted-foreground">Tap for explanation</p>
                      </div>
                      <CheckCircle className="h-4 w-4 text-secondary" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button className="w-full" size="lg">
                Share Analysis
              </Button>
              <Button variant="outline" className="w-full bg-transparent" onClick={() => setShowResults(false)}>
                Scan Another Document
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Popup Modal */}
      {selectedClause && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
          <Card className="w-full max-w-md mx-4 mb-4 rounded-t-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold flex items-center space-x-2">
                  {clauseExplanations[selectedClause as keyof typeof clauseExplanations].risk === "high" ? (
                    <AlertTriangle className="h-5 w-5 text-destructive" />
                  ) : (
                    <CheckCircle className="h-5 w-5 text-secondary" />
                  )}
                  <span>{clauseExplanations[selectedClause as keyof typeof clauseExplanations].title}</span>
                </h3>
                <Button variant="ghost" size="sm" onClick={() => setSelectedClause(null)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>

              <div className="space-y-4">
                <div className="p-3 bg-muted rounded-lg">
                  <p className="font-mono text-sm">
                    "{clauseExplanations[selectedClause as keyof typeof clauseExplanations].text}"
                  </p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">
                    {clauseExplanations[selectedClause as keyof typeof clauseExplanations].explanation}
                  </p>
                </div>

                <div className="flex items-center space-x-2 p-3 bg-muted/50 rounded-lg">
                  <Volume2 className="h-4 w-4 text-primary" />
                  <p className="text-sm">
                    {clauseExplanations[selectedClause as keyof typeof clauseExplanations].hindi}
                  </p>
                </div>

                <Button className="w-full" onClick={() => setSelectedClause(null)}>
                  Got it
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
