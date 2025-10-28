"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Monitor, Scan, FileText, Printer, User, Clock, CheckCircle, AlertTriangle, CreditCard } from "lucide-react"

export default function Kiosk() {
  const [kioskState, setKioskState] = useState<"welcome" | "scanning" | "processing" | "results" | "printing">(
    "welcome",
  )
  const [scanProgress, setScanProgress] = useState(0)

  const startScanning = () => {
    setKioskState("scanning")
    setScanProgress(0)

    const interval = setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setKioskState("processing")
          setTimeout(() => {
            setKioskState("results")
          }, 2000)
          return 100
        }
        return prev + 10
      })
    }, 300)
  }

  const printSummary = () => {
    setKioskState("printing")
    setTimeout(() => {
      setKioskState("welcome")
    }, 3000)
  }

  const resetKiosk = () => {
    setKioskState("welcome")
    setScanProgress(0)
  }

  return (
    <div className="h-screen bg-gradient-to-b from-slate-800 to-slate-900 overflow-hidden">
      {/* Kiosk Hardware Frame */}
      <div className="h-full flex flex-col">
        {/* Hardware Status Bar */}
        <div className="bg-slate-700 px-6 py-2 flex justify-between items-center text-white text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>ONLINE</span>
            </div>
            <div className="flex items-center space-x-2">
              <Monitor className="h-4 w-4" />
              <span>Terminal ID: LLS-001</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <span>12:34 PM</span>
            <span>Campus Library</span>
          </div>
        </div>

        {/* Main Screen */}
        <div className="flex-1 bg-white m-4 rounded-lg shadow-2xl overflow-hidden">
          {/* Kiosk Header */}
          <div className="bg-gradient-to-r from-primary to-secondary text-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <Monitor className="h-6 w-6" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">Legal Lens Kiosk</h1>
                  <p className="text-white/90">Free Document Analysis Terminal</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm opacity-90">Available 24/7</div>
                <div className="text-xs opacity-75">Touch to continue</div>
              </div>
            </div>
          </div>

          {/* Screen Content */}
          <div className="p-8 h-full">
            {kioskState === "welcome" && (
              <div className="text-center space-y-8">
                <div className="space-y-4">
                  <div className="mx-auto w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center">
                    <FileText className="h-16 w-16 text-primary" />
                  </div>
                  <h2 className="text-4xl font-bold text-gray-800">Welcome!</h2>
                  <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Get instant legal document analysis. Perfect for students reviewing rental agreements and contracts.
                  </p>
                </div>

                {/* Service Options */}
                <div className="grid grid-cols-3 gap-6 max-w-4xl mx-auto">
                  <Card className="border-2 border-primary/20 hover:border-primary/40 transition-all cursor-pointer transform hover:scale-105">
                    <CardContent className="p-8 text-center">
                      <Scan className="h-16 w-16 mx-auto mb-4 text-primary" />
                      <h3 className="text-xl font-semibold mb-2">1. Scan</h3>
                      <p className="text-gray-600">Place document on scanner bed</p>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-secondary/20 hover:border-secondary/40 transition-all cursor-pointer transform hover:scale-105">
                    <CardContent className="p-8 text-center">
                      <FileText className="h-16 w-16 mx-auto mb-4 text-secondary" />
                      <h3 className="text-xl font-semibold mb-2">2. Analyze</h3>
                      <p className="text-gray-600">AI reviews for risks</p>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-accent/20 hover:border-accent/40 transition-all cursor-pointer transform hover:scale-105">
                    <CardContent className="p-8 text-center">
                      <Printer className="h-16 w-16 mx-auto mb-4 text-accent" />
                      <h3 className="text-xl font-semibold mb-2">3. Print</h3>
                      <p className="text-gray-600">Get simplified summary</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Large Touch Button */}
                <Button
                  size="lg"
                  onClick={startScanning}
                  className="h-20 px-16 text-2xl bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                >
                  <Scan className="h-8 w-8 mr-4" />
                  START ANALYSIS
                </Button>

                {/* Service Info */}
                <div className="flex justify-center space-x-8 text-gray-600">
                  <div className="flex items-center space-x-2">
                    <User className="h-5 w-5" />
                    <span>No ID Required</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5" />
                    <span>100% Free</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5" />
                    <span>2 Min Process</span>
                  </div>
                </div>
              </div>
            )}

            {kioskState === "scanning" && (
              <div className="text-center space-y-8">
                <div className="mx-auto w-40 h-40 bg-primary/10 rounded-full flex items-center justify-center">
                  <Scan className="h-20 w-20 text-primary animate-pulse" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold text-gray-800">Scanning Document...</h2>
                  <p className="text-xl text-gray-600">Keep document flat on scanner bed</p>
                  <div className="max-w-lg mx-auto">
                    <Progress value={scanProgress} className="h-4" />
                    <p className="text-lg text-gray-600 mt-3">{scanProgress}% Complete</p>
                  </div>
                </div>

                {/* Scanner Simulation */}
                <div className="bg-gray-100 p-6 rounded-lg max-w-md mx-auto">
                  <div className="text-sm text-gray-500 mb-2">Scanner Bed</div>
                  <div className="bg-white border-2 border-dashed border-gray-300 p-4 rounded">
                    <div className="space-y-2">
                      <div className="h-3 bg-gray-200 rounded"></div>
                      <div className="h-3 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-3 bg-red-200 rounded w-2/3"></div>
                      <div className="h-3 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {kioskState === "processing" && (
              <div className="text-center space-y-8">
                <div className="mx-auto w-40 h-40 bg-secondary/10 rounded-full flex items-center justify-center">
                  <FileText className="h-20 w-20 text-secondary animate-pulse" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold text-gray-800">AI Analysis in Progress...</h2>
                  <p className="text-xl text-gray-600">Reviewing rental agreement clauses</p>
                  <div className="flex justify-center space-x-2">
                    <div className="w-4 h-4 bg-secondary rounded-full animate-bounce"></div>
                    <div
                      className="w-4 h-4 bg-secondary rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-4 h-4 bg-secondary rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            {kioskState === "results" && (
              <div className="space-y-6">
                <div className="text-center">
                  <div className="mx-auto w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="h-10 w-10 text-secondary" />
                  </div>
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">Analysis Complete!</h2>
                  <p className="text-xl text-gray-600">Your rental agreement has been reviewed</p>
                </div>

                {/* Results Display */}
                <Card className="border-2 border-primary/20 max-w-3xl mx-auto">
                  <CardContent className="p-8">
                    <h3 className="text-2xl font-bold text-center mb-6">Document Summary</h3>

                    <div className="grid grid-cols-3 gap-6 mb-6">
                      <div className="text-center p-6 bg-destructive/10 rounded-lg">
                        <div className="text-4xl font-bold text-destructive mb-2">1</div>
                        <p className="font-semibold text-destructive">High Risk</p>
                        <p className="text-sm text-gray-600">Excessive late fee</p>
                      </div>
                      <div className="text-center p-6 bg-accent/10 rounded-lg">
                        <div className="text-4xl font-bold text-accent mb-2">0</div>
                        <p className="font-semibold text-accent">Medium Risk</p>
                        <p className="text-sm text-gray-600">Review needed</p>
                      </div>
                      <div className="text-center p-6 bg-secondary/10 rounded-lg">
                        <div className="text-4xl font-bold text-secondary mb-2">3</div>
                        <p className="font-semibold text-secondary">Standard</p>
                        <p className="text-sm text-gray-600">Fair terms</p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <div className="p-4 border-l-4 border-destructive bg-destructive/5 rounded-r-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <AlertTriangle className="h-5 w-5 text-destructive" />
                          <h4 className="font-bold text-destructive">HIGH RISK: Daily Late Fee</h4>
                        </div>
                        <p className="text-gray-700">₹500 per day is excessive. Negotiate for lower flat fee.</p>
                      </div>

                      <div className="p-4 border-l-4 border-secondary bg-secondary/5 rounded-r-lg">
                        <div className="flex items-center space-x-2 mb-2">
                          <CheckCircle className="h-5 w-5 text-secondary" />
                          <h4 className="font-bold text-secondary">STANDARD: Notice Period</h4>
                        </div>
                        <p className="text-gray-700">30-day notice is fair and standard practice.</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Action Buttons */}
                <div className="flex justify-center space-x-6">
                  <Button size="lg" onClick={printSummary} className="h-16 px-12 text-xl bg-accent hover:bg-accent/90">
                    <Printer className="h-6 w-6 mr-3" />
                    PRINT SUMMARY
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={resetKiosk}
                    className="h-16 px-12 text-xl border-2 bg-transparent"
                  >
                    <Scan className="h-6 w-6 mr-3" />
                    SCAN ANOTHER
                  </Button>
                </div>
              </div>
            )}

            {kioskState === "printing" && (
              <div className="text-center space-y-8">
                <div className="mx-auto w-40 h-40 bg-accent/10 rounded-full flex items-center justify-center">
                  <Printer className="h-20 w-20 text-accent animate-pulse" />
                </div>
                <div className="space-y-4">
                  <h2 className="text-3xl font-bold text-gray-800">Printing Summary...</h2>
                  <p className="text-xl text-gray-600">Please collect your document from the printer tray</p>
                  <div className="max-w-lg mx-auto">
                    <Progress value={85} className="h-4" />
                    <p className="text-lg text-gray-600 mt-3">Printing...</p>
                  </div>
                </div>

                {/* Printer Simulation */}
                <div className="bg-gray-100 p-6 rounded-lg max-w-md mx-auto">
                  <div className="text-sm text-gray-500 mb-2">Printer Tray</div>
                  <div className="bg-white border border-gray-300 p-4 rounded shadow-sm">
                    <div className="text-xs text-gray-700 space-y-1">
                      <div className="font-bold">LEGAL LENS ANALYSIS SUMMARY</div>
                      <div>Document: Rental Agreement</div>
                      <div>Risk Level: HIGH (1 issue found)</div>
                      <div>Recommendation: Negotiate late fees</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Hardware Footer */}
        <div className="bg-slate-700 px-6 py-3 text-white text-sm">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <span>Legal Lens Suite © 2024</span>
              <span>•</span>
              <span>Free Legal Document Analysis</span>
            </div>
            <div className="flex items-center space-x-4">
              <span>Help: Press HELP button</span>
              <CreditCard className="h-4 w-4" />
              <span>No payment required</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
