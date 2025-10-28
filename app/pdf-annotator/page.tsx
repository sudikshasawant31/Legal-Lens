"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { ArrowLeft, Chrome, FileText, AlertTriangle, CheckCircle, Info, Download, Share } from "lucide-react"
import Link from "next/link"

export default function PDFAnnotator() {
  const [selectedAnnotation, setSelectedAnnotation] = useState<number | null>(1)

  const annotations = [
    {
      id: 1,
      type: "risk",
      title: "Excessive Late Fee",
      page: 1,
      position: { top: "45%", left: "20%" },
      content: "₹500 per day late fee",
      explanation:
        "This daily late fee is significantly higher than industry standards (typically 3-5% of monthly rent). Consider negotiating a more reasonable penalty structure.",
      severity: "high",
      suggestion: "Propose a flat late fee of ₹1,000-2,000 or 5% of monthly rent, whichever is lower.",
    },
    {
      id: 2,
      type: "standard",
      title: "Standard Notice Period",
      page: 1,
      position: { top: "65%", left: "20%" },
      content: "30-day notice period",
      explanation:
        "This notice period is standard and reasonable for both parties. It provides adequate time for landlords to find new tenants and tenants to find new accommodation.",
      severity: "low",
      suggestion: "No changes needed - this is a fair term.",
    },
    {
      id: 3,
      type: "info",
      title: "Security Deposit",
      page: 1,
      position: { top: "25%", left: "60%" },
      content: "₹50,000 security deposit",
      explanation:
        "Security deposit is within reasonable limits (2x monthly rent). Ensure refund conditions are clearly specified.",
      severity: "medium",
      suggestion: "Verify that deposit refund timeline and conditions are clearly stated.",
    },
  ]

  const getAnnotationColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "border-destructive bg-destructive/10 text-destructive"
      case "medium":
        return "border-accent bg-accent/10 text-accent"
      default:
        return "border-secondary bg-secondary/10 text-secondary"
    }
  }

  const getAnnotationIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return <AlertTriangle className="h-3 w-3" />
      case "medium":
        return <Info className="h-3 w-3" />
      default:
        return <CheckCircle className="h-3 w-3" />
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
            <h1 className="text-xl font-bold">PDF Annotator Plugin</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="flex items-center space-x-1">
              <Chrome className="h-3 w-3" />
              <span>Browser Extension</span>
            </Badge>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100vh-4rem)]">
        {/* PDF Viewer */}
        <div className="flex-1 border-r bg-muted/20">
          <div className="p-4 border-b bg-background">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <FileText className="h-4 w-4" />
                <span className="font-medium">rental-agreement.pdf</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download
                </Button>
                <Button variant="outline" size="sm">
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>

          {/* Simulated PDF Content */}
          <div className="relative p-8 bg-white m-4 shadow-lg" style={{ aspectRatio: "8.5/11" }}>
            <div className="space-y-4 text-sm font-mono">
              <div className="text-center font-bold text-lg mb-6">RENTAL AGREEMENT</div>

              <p>This Rental Agreement is entered into on [DATE] between:</p>

              <div className="ml-4 space-y-2">
                <p>
                  <strong>Landlord:</strong> [LANDLORD NAME]
                </p>
                <p>
                  <strong>Tenant:</strong> [TENANT NAME]
                </p>
                <p>
                  <strong>Property:</strong> [PROPERTY ADDRESS]
                </p>
              </div>

              <div className="mt-6">
                <p className="font-semibold mb-2">TERMS AND CONDITIONS:</p>

                <div className="space-y-3 ml-4">
                  <p>
                    1. <strong>Monthly Rent:</strong> ₹25,000 due on the 1st of each month
                  </p>

                  <div
                    className="relative p-2 rounded border-2 border-secondary bg-secondary/10"
                    style={{ position: "relative" }}
                  >
                    <p>
                      2. <strong>Security Deposit:</strong> ₹50,000 (refundable upon lease termination)
                    </p>
                    {/* Annotation marker */}
                    <div
                      className={`absolute w-4 h-4 rounded-full border-2 cursor-pointer ${getAnnotationColor("medium")} ${selectedAnnotation === 3 ? "ring-2 ring-accent" : ""}`}
                      style={{ top: "10px", right: "-8px" }}
                      onClick={() => setSelectedAnnotation(3)}
                    >
                      <div className="w-full h-full flex items-center justify-center">
                        {getAnnotationIcon("medium")}
                      </div>
                    </div>
                  </div>

                  <div
                    className="relative p-2 rounded border-2 border-destructive bg-destructive/10"
                    style={{ position: "relative" }}
                  >
                    <p>
                      3. <strong>Late Payment:</strong> ₹500 per day penalty for overdue rent
                    </p>
                    {/* Annotation marker */}
                    <div
                      className={`absolute w-4 h-4 rounded-full border-2 cursor-pointer ${getAnnotationColor("high")} ${selectedAnnotation === 1 ? "ring-2 ring-destructive" : ""}`}
                      style={{ top: "10px", right: "-8px" }}
                      onClick={() => setSelectedAnnotation(1)}
                    >
                      <div className="w-full h-full flex items-center justify-center">{getAnnotationIcon("high")}</div>
                    </div>
                  </div>

                  <div
                    className="relative p-2 rounded border-2 border-secondary bg-secondary/10"
                    style={{ position: "relative" }}
                  >
                    <p>
                      4. <strong>Notice Period:</strong> 30 days written notice required for termination
                    </p>
                    {/* Annotation marker */}
                    <div
                      className={`absolute w-4 h-4 rounded-full border-2 cursor-pointer ${getAnnotationColor("low")} ${selectedAnnotation === 2 ? "ring-2 ring-secondary" : ""}`}
                      style={{ top: "10px", right: "-8px" }}
                      onClick={() => setSelectedAnnotation(2)}
                    >
                      <div className="w-full h-full flex items-center justify-center">{getAnnotationIcon("low")}</div>
                    </div>
                  </div>

                  <p>
                    5. <strong>Maintenance:</strong> Tenant responsible for minor repairs under ₹1,000
                  </p>
                  <p>
                    6. <strong>Utilities:</strong> Tenant responsible for electricity, water, and internet
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <p>
                  <strong>Landlord Signature:</strong> ___________________ Date: ___________
                </p>
                <p>
                  <strong>Tenant Signature:</strong> ___________________ Date: ___________
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Annotation Panel */}
        <div className="w-80 bg-background border-l">
          <div className="p-4 border-b">
            <h2 className="font-semibold">AI Analysis & Annotations</h2>
            <p className="text-sm text-muted-foreground">3 annotations found</p>
          </div>

          <ScrollArea className="h-full">
            <div className="p-4 space-y-4">
              {annotations.map((annotation) => (
                <Card
                  key={annotation.id}
                  className={`cursor-pointer transition-all ${
                    selectedAnnotation === annotation.id ? "ring-2 ring-primary shadow-md" : ""
                  }`}
                  onClick={() => setSelectedAnnotation(annotation.id)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm flex items-center space-x-2">
                        {getAnnotationIcon(annotation.severity)}
                        <span>{annotation.title}</span>
                      </CardTitle>
                      <Badge
                        variant={
                          annotation.severity === "high"
                            ? "destructive"
                            : annotation.severity === "medium"
                              ? "default"
                              : "secondary"
                        }
                        className="text-xs"
                      >
                        {annotation.severity}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-2 bg-muted/50 rounded text-xs font-mono">"{annotation.content}"</div>

                    <div>
                      <h4 className="text-xs font-semibold mb-1">Analysis:</h4>
                      <p className="text-xs text-muted-foreground">{annotation.explanation}</p>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="text-xs font-semibold mb-1">Suggestion:</h4>
                      <p className="text-xs text-muted-foreground">{annotation.suggestion}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Summary Card */}
              <Card className="mt-6 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-sm">Document Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>High Risk Issues:</span>
                    <span className="font-semibold text-destructive">1</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Medium Risk Issues:</span>
                    <span className="font-semibold text-accent">1</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span>Standard Terms:</span>
                    <span className="font-semibold text-secondary">1</span>
                  </div>
                  <Separator className="my-2" />
                  <p className="text-xs text-muted-foreground">
                    Overall: Review the late fee clause before signing. Other terms are reasonable.
                  </p>
                </CardContent>
              </Card>
            </div>
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}
