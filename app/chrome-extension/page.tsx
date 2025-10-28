"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  ArrowLeft,
  Chrome,
  Mail,
  FileText,
  AlertTriangle,
  CheckCircle,
  Info,
  X,
  Minimize2,
  Maximize2,
} from "lucide-react"
import Link from "next/link"

export default function ChromeExtension() {
  const [isExtensionOpen, setIsExtensionOpen] = useState(true)
  const [isMinimized, setIsMinimized] = useState(false)
  const [selectedEmail, setSelectedEmail] = useState("rental-agreement")

  const emailContent = {
    "rental-agreement": {
      subject: "Rental Agreement - Please Review and Sign",
      sender: "landlord@example.com",
      content: `Hi John,

Please find attached the rental agreement for the apartment at 123 Main Street. 

Key terms:
- Monthly rent: ₹25,000 (due 1st of each month)
- Security deposit: ₹50,000 
- Late payment penalty: ₹500 per day
- Notice period: 30 days written notice
- Lease duration: 12 months

Please review and let me know if you have any questions. We can sign this weekend.

Best regards,
Sarah (Landlord)`,
      attachment: "rental-agreement.pdf",
    },
    "job-offer": {
      subject: "Job Offer - Software Developer Position",
      sender: "hr@techcorp.com",
      content: `Dear John,

We are pleased to offer you the position of Software Developer at TechCorp.

Employment terms:
- Salary: ₹8,00,000 per annum
- Probation period: 6 months
- Notice period: 60 days
- Non-compete clause: 1 year
- Working hours: 9 AM - 6 PM

Please review the attached employment contract and confirm your acceptance.

Best regards,
HR Team`,
      attachment: "employment-contract.pdf",
    },
  }

  const analysisResults = {
    "rental-agreement": {
      riskLevel: "medium",
      summary: "1 high-risk clause identified in rental agreement",
      issues: [
        {
          type: "high",
          title: "Excessive Late Fee",
          description: "₹500 per day late fee is significantly higher than standard rates (3-5% of monthly rent)",
          suggestion: "Negotiate for a flat late fee of ₹1,000-2,000 instead",
        },
        {
          type: "medium",
          title: "Security Deposit",
          description: "₹50,000 deposit is within reasonable limits but ensure refund conditions are clear",
          suggestion: "Confirm deposit refund timeline and conditions in writing",
        },
        {
          type: "low",
          title: "Notice Period",
          description: "30-day notice period is standard and fair for both parties",
          suggestion: "No action needed - this is a reasonable term",
        },
      ],
    },
    "job-offer": {
      riskLevel: "high",
      summary: "2 high-risk clauses found in employment contract",
      issues: [
        {
          type: "high",
          title: "Long Non-Compete Period",
          description: "1-year non-compete clause may limit future job opportunities significantly",
          suggestion: "Try to negotiate a shorter period (3-6 months) or specific industry limitations",
        },
        {
          type: "high",
          title: "Extended Notice Period",
          description: "60-day notice period is longer than standard (typically 30 days for this role)",
          suggestion: "Request reduction to 30 days or negotiate mutual agreement clause",
        },
        {
          type: "medium",
          title: "Probation Period",
          description: "6-month probation is on the longer side but not uncommon for senior roles",
          suggestion: "Consider negotiating performance review milestones during probation",
        },
      ],
    },
  }

  const getRiskColor = (type: string) => {
    switch (type) {
      case "high":
        return "text-destructive"
      case "medium":
        return "text-accent"
      default:
        return "text-secondary"
    }
  }

  const getRiskIcon = (type: string) => {
    switch (type) {
      case "high":
        return <AlertTriangle className="h-4 w-4" />
      case "medium":
        return <Info className="h-4 w-4" />
      default:
        return <CheckCircle className="h-4 w-4" />
    }
  }

  const currentEmail = emailContent[selectedEmail as keyof typeof emailContent]
  const currentAnalysis = analysisResults[selectedEmail as keyof typeof analysisResults]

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
            <h1 className="text-xl font-bold">Chrome Extension</h1>
          </div>
          <Badge variant="secondary" className="flex items-center space-x-1">
            <Chrome className="h-3 w-3" />
            <span>Browser Integration</span>
          </Badge>
        </div>
      </header>

      {/* Browser Simulation */}
      <div className="h-[calc(100vh-4rem)] bg-gray-100">
        {/* Browser Chrome */}
        <div className="bg-white border-b shadow-sm p-2">
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            </div>
            <div className="flex-1 bg-gray-100 rounded px-3 py-1 text-sm text-gray-600">
              https://mail.google.com/mail/u/0/#inbox
            </div>
            <Chrome className="h-4 w-4 text-gray-400" />
          </div>
        </div>

        <div className="flex h-full">
          {/* Gmail Interface */}
          <div className="flex-1 bg-white">
            {/* Gmail Header */}
            <div className="border-b p-4 bg-white">
              <div className="flex items-center space-x-4">
                <Mail className="h-6 w-6 text-red-500" />
                <h2 className="text-xl font-semibold">Gmail</h2>
              </div>
            </div>

            {/* Email List */}
            <div className="border-r">
              <div className="p-4 border-b">
                <h3 className="font-semibold mb-3">Inbox</h3>
                <div className="space-y-2">
                  <div
                    className={`p-3 rounded cursor-pointer transition-colors ${
                      selectedEmail === "rental-agreement"
                        ? "bg-primary/10 border border-primary/20"
                        : "hover:bg-gray-50"
                    }`}
                    onClick={() => setSelectedEmail("rental-agreement")}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">landlord@example.com</span>
                      <Badge variant="destructive" className="text-xs">
                        High Risk
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 truncate">Rental Agreement - Please Review and Sign</p>
                    <p className="text-xs text-gray-400">2 hours ago</p>
                  </div>

                  <div
                    className={`p-3 rounded cursor-pointer transition-colors ${
                      selectedEmail === "job-offer" ? "bg-primary/10 border border-primary/20" : "hover:bg-gray-50"
                    }`}
                    onClick={() => setSelectedEmail("job-offer")}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">hr@techcorp.com</span>
                      <Badge variant="destructive" className="text-xs">
                        High Risk
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600 truncate">Job Offer - Software Developer Position</p>
                    <p className="text-xs text-gray-400">1 day ago</p>
                  </div>
                </div>
              </div>

              {/* Email Content */}
              <div className="p-4">
                <div className="mb-4">
                  <h3 className="font-semibold text-lg mb-2">{currentEmail.subject}</h3>
                  <div className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
                    <span>From: {currentEmail.sender}</span>
                  </div>
                </div>

                <div className="prose prose-sm max-w-none">
                  <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">{currentEmail.content}</pre>
                </div>

                <div className="mt-4 p-3 bg-gray-50 rounded flex items-center space-x-2">
                  <FileText className="h-4 w-4 text-gray-500" />
                  <span className="text-sm">{currentEmail.attachment}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Legal Lens Extension Panel */}
          {isExtensionOpen && (
            <div className={`bg-white border-l shadow-lg transition-all ${isMinimized ? "w-12" : "w-80"}`}>
              {/* Extension Header */}
              <div className="p-3 border-b bg-primary/5 flex items-center justify-between">
                {!isMinimized && (
                  <div className="flex items-center space-x-2">
                    <div className="w-6 h-6 bg-primary/10 rounded flex items-center justify-center">
                      <FileText className="h-3 w-3 text-primary" />
                    </div>
                    <span className="font-semibold text-sm">Legal Lens</span>
                  </div>
                )}
                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsMinimized(!isMinimized)}
                    className="h-6 w-6 p-0"
                  >
                    {isMinimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setIsExtensionOpen(false)} className="h-6 w-6 p-0">
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>

              {!isMinimized && (
                <ScrollArea className="h-full">
                  <div className="p-4 space-y-4">
                    {/* Risk Summary */}
                    <Card className="border-primary/20">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm flex items-center space-x-2">
                          <AlertTriangle className="h-4 w-4 text-destructive" />
                          <span>Document Analysis</span>
                        </CardTitle>
                        <CardDescription className="text-xs">{currentAnalysis.summary}</CardDescription>
                      </CardHeader>
                    </Card>

                    {/* Issues List */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Identified Issues</h4>
                      {currentAnalysis.issues.map((issue, index) => (
                        <Card key={index} className="border-l-4 border-l-destructive">
                          <CardContent className="p-3">
                            <div className="flex items-start space-x-2 mb-2">
                              <div className={getRiskColor(issue.type)}>{getRiskIcon(issue.type)}</div>
                              <div className="flex-1">
                                <h5 className="font-medium text-sm">{issue.title}</h5>
                                <Badge
                                  variant={
                                    issue.type === "high"
                                      ? "destructive"
                                      : issue.type === "medium"
                                        ? "default"
                                        : "secondary"
                                  }
                                  className="text-xs mt-1"
                                >
                                  {issue.type} risk
                                </Badge>
                              </div>
                            </div>
                            <p className="text-xs text-muted-foreground mb-2">{issue.description}</p>
                            <Separator className="my-2" />
                            <div>
                              <p className="text-xs font-medium mb-1">Suggestion:</p>
                              <p className="text-xs text-muted-foreground">{issue.suggestion}</p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>

                    {/* Quick Actions */}
                    <Card>
                      <CardHeader className="pb-3">
                        <CardTitle className="text-sm">Quick Actions</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                        <Button variant="outline" size="sm" className="w-full justify-start text-xs bg-transparent">
                          <FileText className="h-3 w-3 mr-2" />
                          Generate Summary
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start text-xs bg-transparent">
                          <Mail className="h-3 w-3 mr-2" />
                          Email Analysis
                        </Button>
                        <Button variant="outline" size="sm" className="w-full justify-start text-xs bg-transparent">
                          <AlertTriangle className="h-3 w-3 mr-2" />
                          Risk Report
                        </Button>
                      </CardContent>
                    </Card>

                    {/* Extension Info */}
                    <div className="text-center pt-4 border-t">
                      <p className="text-xs text-muted-foreground">Legal Lens Extension v1.0</p>
                      <p className="text-xs text-muted-foreground">Powered by AI</p>
                    </div>
                  </div>
                </ScrollArea>
              )}
            </div>
          )}
        </div>

        {/* Extension Toggle (when closed) */}
        {!isExtensionOpen && (
          <div className="fixed bottom-4 right-4">
            <Button onClick={() => setIsExtensionOpen(true)} className="rounded-full w-12 h-12 shadow-lg">
              <FileText className="h-5 w-5" />
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
