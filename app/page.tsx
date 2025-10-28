"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FileUploadZone } from "@/components/file-upload-zone"
import { Smartphone, FileText, Chrome, Phone, Mic, Monitor, Scan, Brain, Shield, Zap, Users } from "lucide-react"
import Link from "next/link"

export default function LegalLensSuite() {
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  const handleFileSelect = (file: File) => {
    setUploadedFile(file)
    // Here you would typically send the file to your backend
    console.log("File selected:", file.name)
  }

  const touchpoints = [
    {
      id: "ar-scanner",
      title: "AR Mobile Scanner",
      description: "Scan documents with your phone camera for instant risk analysis",
      icon: Smartphone,
      color: "bg-primary",
      href: "/ar-scanner",
    },
    {
      id: "flowchart",
      title: "Flowchart Generator",
      description: "Transform complex legal documents into visual timelines",
      icon: FileText,
      color: "bg-secondary",
      href: "/flowchart",
    },
    {
      id: "pdf-annotator",
      title: "PDF Annotator Plugin",
      description: "Get AI-powered annotations directly in your browser",
      icon: Chrome,
      color: "bg-accent",
      href: "/pdf-annotator",
    },
    {
      id: "voice-hotline",
      title: "Voice Hotline",
      description: "Call our AI hotline for spoken legal explanations",
      icon: Phone,
      color: "bg-destructive",
      href: "/voice-hotline",
    },
    {
      id: "smart-speaker",
      title: "Smart Speaker",
      description: "Ask your smart speaker about your legal documents",
      icon: Mic,
      color: "bg-primary",
      href: "/smart-speaker",
    },
    {
      id: "kiosk",
      title: "Rural/College Kiosk",
      description: "Access legal help at campus and community kiosks",
      icon: Monitor,
      color: "bg-secondary",
      href: "/kiosk",
    },
    {
      id: "chrome-extension",
      title: "Chrome Extension",
      description: "Get instant legal analysis while browsing emails and documents",
      icon: Chrome,
      color: "bg-accent",
      href: "/chrome-extension",
    },
  ]

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning identifies risks and explains complex clauses",
    },
    {
      icon: Shield,
      title: "Risk Detection",
      description: "Automatically highlights potentially problematic terms and conditions",
    },
    {
      icon: Zap,
      title: "Instant Results",
      description: "Get immediate feedback and explanations in simple language",
    },
    {
      icon: Users,
      title: "Multi-Channel Access",
      description: "Access legal help through 7 different touchpoints and interfaces",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold text-foreground">Legal Lens Suite</h1>
          </div>
          <Badge variant="secondary" className="text-xs">
            Your Legal Navigator
          </Badge>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-12">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl text-balance">
            Navigate Legal Documents with AI
          </h2>
          <p className="mt-6 text-lg leading-8 text-muted-foreground text-pretty">
            Upload, scan, or analyze any legal document through our AI-powered platform. Get instant risk detection,
            visual explanations, and multi-channel access to legal insights.
          </p>

          {/* Central AI Engine Card - Enhanced */}
          <Card className="mt-12 mx-auto max-w-2xl border-2 border-primary/20 shadow-lg hover:shadow-xl transition-shadow duration-300">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary/20 to-primary/10 mb-2">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Central AI Engine</CardTitle>
              <CardDescription className="text-base">
                Start by uploading or scanning your legal document
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FileUploadZone onFileSelect={handleFileSelect} />

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">Or</span>
                </div>
              </div>

              <Button size="lg" variant="outline" className="w-full h-12 gap-2 bg-transparent hover:bg-secondary/10">
                <Scan className="h-5 w-5" />
                Scan with Camera
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-12">
        <div className="mx-auto max-w-4xl">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">Powerful AI Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-md transition-shadow duration-200">
                <CardContent className="pt-6">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Touchpoints Grid */}
      <section className="container py-12">
        <div className="mx-auto max-w-6xl">
          <h3 className="text-2xl font-bold text-center mb-8 text-foreground">Access Legal Help Your Way</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {touchpoints.map((touchpoint) => (
              <Card
                key={touchpoint.id}
                className="group hover:shadow-lg transition-all duration-200 cursor-pointer hover:-translate-y-1"
              >
                <CardHeader>
                  <div
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${touchpoint.color} mb-4`}
                  >
                    <touchpoint.icon className="h-6 w-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{touchpoint.title}</CardTitle>
                  <CardDescription>{touchpoint.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={touchpoint.href}>
                    <Button
                      variant="outline"
                      className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors bg-transparent"
                    >
                      Try Now
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container py-8">
          <div className="text-center text-sm text-muted-foreground">
            <p>Legal Lens Suite - Making legal documents accessible to everyone</p>
            <p className="mt-2">Powered by AI • Multi-channel Access • Risk Detection</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
