"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, FileText, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

interface FileUploadZoneProps {
  onFileSelect?: (file: File) => void
}

export function FileUploadZone({ onFileSelect }: FileUploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success" | "error">("idle")
  const fileInputRef = useRef<HTMLInputElement>(null)

  const acceptedFormats = [".pdf", ".doc", ".docx", ".txt", ".rtf"]
  const maxFileSize = 50 * 1024 * 1024 // 50MB

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const validateFile = (file: File): boolean => {
    const fileExtension = "." + file.name.split(".").pop()?.toLowerCase()

    if (!acceptedFormats.includes(fileExtension)) {
      setUploadStatus("error")
      setTimeout(() => setUploadStatus("idle"), 3000)
      return false
    }

    if (file.size > maxFileSize) {
      setUploadStatus("error")
      setTimeout(() => setUploadStatus("idle"), 3000)
      return false
    }

    return true
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    const files = e.dataTransfer.files
    if (files.length > 0) {
      const file = files[0]
      if (validateFile(file)) {
        processFile(file)
      }
    }
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.currentTarget.files
    if (files && files.length > 0) {
      const file = files[0]
      if (validateFile(file)) {
        processFile(file)
      }
    }
  }

  const processFile = (file: File) => {
    setUploadedFile(file)
    setUploadStatus("uploading")

    // Simulate upload delay
    setTimeout(() => {
      setUploadStatus("success")
      onFileSelect?.(file)

      // Reset after 2 seconds
      setTimeout(() => {
        setUploadStatus("idle")
        setUploadedFile(null)
      }, 2000)
    }, 1500)
  }

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="w-full space-y-4">
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedFormats.join(",")}
        onChange={handleFileInputChange}
        className="hidden"
        aria-label="Upload document"
      />

      {/* Drag and Drop Zone */}
      <Card
        className={`border-2 transition-all duration-200 cursor-pointer ${
          isDragging
            ? "border-primary bg-primary/5 scale-105"
            : "border-dashed border-border hover:border-primary/50 hover:bg-muted/50"
        } ${uploadStatus === "success" ? "border-green-500 bg-green-50" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={triggerFileInput}
      >
        <CardContent className="pt-8 pb-8 text-center">
          <div className="flex flex-col items-center gap-4">
            {uploadStatus === "success" ? (
              <>
                <CheckCircle className="h-12 w-12 text-green-500 animate-bounce" />
                <div>
                  <p className="font-semibold text-green-700">Upload Successful!</p>
                  <p className="text-sm text-green-600">{uploadedFile?.name}</p>
                </div>
              </>
            ) : uploadStatus === "error" ? (
              <>
                <AlertCircle className="h-12 w-12 text-red-500" />
                <div>
                  <p className="font-semibold text-red-700">Upload Failed</p>
                  <p className="text-sm text-red-600">Please check file format and size</p>
                </div>
              </>
            ) : uploadStatus === "uploading" ? (
              <>
                <div className="h-12 w-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                <p className="font-semibold text-foreground">Analyzing Document...</p>
              </>
            ) : (
              <>
                <div className="rounded-full bg-primary/10 p-3">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Drag and drop your document</p>
                  <p className="text-sm text-muted-foreground">or click to browse</p>
                </div>
                <p className="text-xs text-muted-foreground">Supported formats: PDF, DOC, DOCX, TXT, RTF (Max 50MB)</p>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Quick Upload Button */}
      {uploadStatus === "idle" && !uploadedFile && (
        <Button onClick={triggerFileInput} size="lg" className="w-full h-12 gap-2">
          <FileText className="h-5 w-5" />
          Choose File
        </Button>
      )}
    </div>
  )
}
