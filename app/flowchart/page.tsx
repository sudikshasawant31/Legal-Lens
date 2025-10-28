"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Upload, FileText, Clock, AlertTriangle, CheckCircle, Info } from "lucide-react"
import Link from "next/link"

export default function FlowchartGenerator() {
  const [isProcessing, setIsProcessing] = useState(false)
  const [showFlowchart, setShowFlowchart] = useState(false)
  const [selectedStep, setSelectedStep] = useState<number | null>(null)

  const processDocument = () => {
    setIsProcessing(true)
    setTimeout(() => {
      setIsProcessing(false)
      setShowFlowchart(true)
    }, 3000)
  }

  const flowchartSteps = [
    {
      id: 1,
      title: "Sign Lease Agreement",
      description: "Both parties sign the rental agreement",
      status: "completed",
      risk: "low",
      details: "Standard procedure - ensure all terms are clearly understood before signing",
      timeline: "Day 1",
    },
    {
      id: 2,
      title: "Pay Security Deposit",
      description: "Tenant pays ₹50,000 security deposit",
      status: "completed",
      risk: "low",
      details: "Refundable deposit - ensure receipt is provided and terms for refund are clear",
      timeline: "Day 1-3",
    },
    {
      id: 3,
      title: "Monthly Rent Due",
      description: "₹25,000 due on 1st of each month",
      status: "ongoing",
      risk: "medium",
      details: "Set up automatic payments to avoid late fees. Payment due date is strictly enforced",
      timeline: "Monthly",
    },
    {
      id: 4,
      title: "Late Payment Penalty",
      description: "₹500 per day if rent is overdue",
      status: "conditional",
      risk: "high",
      details: "CAUTION: This daily penalty can accumulate quickly. Consider negotiating a grace period",
      timeline: "If late",
    },
    {
      id: 5,
      title: "Notice Period",
      description: "30-day notice required for termination",
      status: "future",
      risk: "low",
      details: "Standard notice period protects both parties. Provide written notice",
      timeline: "When ending lease",
    },
    {
      id: 6,
      title: "Eviction Process",
      description: "Legal eviction if terms are violated",
      status: "conditional",
      risk: "high",
      details: "Last resort after multiple violations. Tenant has legal rights during this process",
      timeline: "If violations occur",
    },
  ]

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "high":
        return "text-destructive border-destructive/30 bg-destructive/10"
      case "medium":
        return "text-accent border-accent/30 bg-accent/10"
      default:
        return "text-secondary border-secondary/30 bg-secondary/10"
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-4 w-4 text-secondary" />
      case "ongoing":
        return <Clock className="h-4 w-4 text-primary" />
      case "conditional":
        return <AlertTriangle className="h-4 w-4 text-accent" />
      default:
        return <Info className="h-4 w-4 text-muted-foreground" />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-4">
            <Link href="/">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>
            </Link>
            <h1 className="text-xl font-bold">Flowchart Generator</h1>
          </div>
          <Badge variant="secondary">AI Timeline</Badge>
        </div>
      </header>

      <div className="container py-6">
        {!showFlowchart ? (
          /* Upload Interface */
          <div className="max-w-2xl mx-auto space-y-6">
            <Card>
              <CardHeader className="text-center">
                <CardTitle>Transform Documents into Visual Timelines</CardTitle>
                <CardDescription>
                  Upload your legal document and we'll create an interactive flowchart showing the process flow
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {!isProcessing ? (
                  <div className="border-2 border-dashed border-border rounded-lg p-12 text-center space-y-4">
                    <FileText className="h-16 w-16 mx-auto text-muted-foreground" />
                    <div>
                      <h3 className="font-semibold mb-2">Upload Your Document</h3>
                      <p className="text-sm text-muted-foreground mb-4">Supports PDF, DOC, DOCX files up to 10MB</p>
                      <Button onClick={processDocument} size="lg">
                        <Upload className="h-4 w-4 mr-2" />
                        Choose File
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center space-y-4">
                    <div className="animate-pulse">
                      <FileText className="h-16 w-16 mx-auto text-primary" />
                    </div>
                    <h3 className="font-semibold">Processing Document...</h3>
                    <p className="text-sm text-muted-foreground">
                      AI is analyzing your document and creating a visual timeline
                    </p>
                    <Progress value={66} className="w-full max-w-xs mx-auto" />
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">How it Works</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                  <div className="space-y-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-sm font-semibold text-primary">1</span>
                    </div>
                    <h4 className="font-medium">Upload</h4>
                    <p className="text-xs text-muted-foreground">Upload your legal document</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-sm font-semibold text-primary">2</span>
                    </div>
                    <h4 className="font-medium">Analyze</h4>
                    <p className="text-xs text-muted-foreground">AI extracts key processes and timelines</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                      <span className="text-sm font-semibold text-primary">3</span>
                    </div>
                    <h4 className="font-medium">Visualize</h4>
                    <p className="text-xs text-muted-foreground">Interactive flowchart with risk analysis</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          /* Flowchart Results */
          <div className="space-y-6">
            {/* Results Header */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Rental Agreement Timeline</CardTitle>
                    <CardDescription>Interactive process flow with risk analysis</CardDescription>
                  </div>
                  <Button variant="outline" onClick={() => setShowFlowchart(false)}>
                    Process Another
                  </Button>
                </div>
              </CardHeader>
            </Card>

            {/* Interactive Flowchart */}
            <Card>
              <CardHeader>
                <CardTitle>Process Timeline</CardTitle>
                <CardDescription>Click on any step for detailed information</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {flowchartSteps.map((step, index) => (
                    <div key={step.id} className="flex items-start space-x-4">
                      {/* Timeline connector */}
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${getRiskColor(step.risk)}`}
                        >
                          {getStatusIcon(step.status)}
                        </div>
                        {index < flowchartSteps.length - 1 && <div className="w-0.5 h-8 bg-border mt-2"></div>}
                      </div>

                      {/* Step content */}
                      <div className="flex-1">
                        <Card
                          className={`cursor-pointer transition-all hover:shadow-md ${
                            selectedStep === step.id ? "ring-2 ring-primary" : ""
                          }`}
                          onClick={() => setSelectedStep(selectedStep === step.id ? null : step.id)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h3 className="font-semibold">{step.title}</h3>
                              <div className="flex items-center space-x-2">
                                <Badge variant="outline" className="text-xs">
                                  {step.timeline}
                                </Badge>
                                <Badge
                                  variant={
                                    step.risk === "high"
                                      ? "destructive"
                                      : step.risk === "medium"
                                        ? "default"
                                        : "secondary"
                                  }
                                  className="text-xs"
                                >
                                  {step.risk} risk
                                </Badge>
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{step.description}</p>

                            {selectedStep === step.id && (
                              <div className="mt-4 p-3 bg-muted/50 rounded-lg">
                                <h4 className="font-medium mb-2">Details:</h4>
                                <p className="text-sm">{step.details}</p>
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Risk Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="border-destructive/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center space-x-2 text-destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <span>High Risk Steps</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-destructive">2</div>
                  <p className="text-xs text-muted-foreground">Require careful attention</p>
                </CardContent>
              </Card>

              <Card className="border-accent/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center space-x-2 text-accent">
                    <Clock className="h-4 w-4" />
                    <span>Medium Risk Steps</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-accent">1</div>
                  <p className="text-xs text-muted-foreground">Monitor regularly</p>
                </CardContent>
              </Card>

              <Card className="border-secondary/30">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm flex items-center space-x-2 text-secondary">
                    <CheckCircle className="h-4 w-4" />
                    <span>Low Risk Steps</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-secondary">3</div>
                  <p className="text-xs text-muted-foreground">Standard procedures</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
