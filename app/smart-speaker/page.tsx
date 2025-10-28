"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Mic, MicOff, Volume2, RotateCcw, MessageCircle } from "lucide-react"
import Link from "next/link"

export default function SmartSpeaker() {
  const [isListening, setIsListening] = useState(false)
  const [currentQuery, setCurrentQuery] = useState("")
  const [currentResponse, setCurrentResponse] = useState("")
  const [conversationHistory, setConversationHistory] = useState<Array<{ query: string; response: string }>>([])
  const [isResponding, setIsResponding] = useState(false)

  const sampleQueries = [
    {
      query: "What does my job contract say about termination?",
      response:
        "Your employment contract states that either party can terminate with 30 days written notice. There's no mention of severance pay for voluntary resignation, but you're entitled to unused vacation days.",
    },
    {
      query: "Are there any risky clauses in my rental agreement?",
      response:
        "Yes, I found one concerning clause. The late fee of ₹500 per day is unusually high. Standard late fees are typically 3-5% of monthly rent. I recommend negotiating this before signing.",
    },
    {
      query: "What's the security deposit amount?",
      response:
        "The security deposit is ₹50,000, which equals two months rent. This is within reasonable limits. Make sure the refund conditions are clearly specified in the agreement.",
    },
    {
      query: "Can I sublet the apartment?",
      response:
        "Let me check your rental agreement... The document doesn't explicitly mention subletting. You should ask your landlord to add a subletting clause to avoid future disputes.",
    },
  ]

  const startListening = () => {
    setIsListening(true)
    // Simulate voice recognition
    setTimeout(() => {
      const randomQuery = sampleQueries[Math.floor(Math.random() * sampleQueries.length)]
      setCurrentQuery(randomQuery.query)
      setIsListening(false)
      setIsResponding(true)

      // Simulate AI processing and response
      setTimeout(() => {
        setCurrentResponse(randomQuery.response)
        setConversationHistory((prev) => [...prev, { query: randomQuery.query, response: randomQuery.response }])
        setIsResponding(false)
      }, 2000)
    }, 3000)
  }

  const stopListening = () => {
    setIsListening(false)
  }

  const clearConversation = () => {
    setConversationHistory([])
    setCurrentQuery("")
    setCurrentResponse("")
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
            <h1 className="text-xl font-bold">Smart Speaker</h1>
          </div>
          <Badge variant="secondary" className="flex items-center space-x-1">
            <Volume2 className="h-3 w-3" />
            <span>Voice Assistant</span>
          </Badge>
        </div>
      </header>

      <div className="container py-6">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Smart Speaker Device */}
          <Card className="text-center">
            <CardContent className="p-8">
              <div className="mx-auto w-32 h-32 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mb-6 relative">
                {/* Speaker rings */}
                <div className="absolute inset-4 border-2 border-primary/30 rounded-full"></div>
                <div className="absolute inset-8 border-2 border-primary/20 rounded-full"></div>

                {/* Center indicator */}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    isListening
                      ? "bg-destructive animate-pulse"
                      : isResponding
                        ? "bg-primary animate-pulse"
                        : "bg-muted"
                  }`}
                >
                  {isListening ? (
                    <Mic className="h-4 w-4 text-white" />
                  ) : isResponding ? (
                    <Volume2 className="h-4 w-4 text-white" />
                  ) : (
                    <Volume2 className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>

                {/* Listening animation rings */}
                {isListening && (
                  <>
                    <div className="absolute inset-0 border-2 border-destructive/50 rounded-full animate-ping"></div>
                    <div
                      className="absolute inset-2 border-2 border-destructive/30 rounded-full animate-ping"
                      style={{ animationDelay: "0.5s" }}
                    ></div>
                  </>
                )}
              </div>

              <h2 className="text-2xl font-bold mb-2">Legal Lens Assistant</h2>
              <p className="text-muted-foreground mb-6">
                {isListening
                  ? "Listening..."
                  : isResponding
                    ? "Processing your question..."
                    : "Ask me anything about your legal documents"}
              </p>

              <div className="flex justify-center space-x-4">
                {!isListening ? (
                  <Button size="lg" onClick={startListening} className="h-12 px-8">
                    <Mic className="h-5 w-5 mr-2" />
                    Start Listening
                  </Button>
                ) : (
                  <Button size="lg" variant="destructive" onClick={stopListening} className="h-12 px-8">
                    <MicOff className="h-5 w-5 mr-2" />
                    Stop Listening
                  </Button>
                )}

                <Button size="lg" variant="outline" onClick={clearConversation} className="h-12 px-8 bg-transparent">
                  <RotateCcw className="h-5 w-5 mr-2" />
                  Clear
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Current Interaction */}
          {(currentQuery || currentResponse || isResponding) && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Current Conversation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {currentQuery && (
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mic className="h-4 w-4 text-secondary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm mb-1">You asked:</p>
                      <p className="text-sm text-muted-foreground">"{currentQuery}"</p>
                    </div>
                  </div>
                )}

                {isResponding && (
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Volume2 className="h-4 w-4 text-primary animate-pulse" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm mb-1">Assistant is thinking...</p>
                      <div className="flex space-x-1">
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
                    </div>
                  </div>
                )}

                {currentResponse && (
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <Volume2 className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm mb-1">Assistant:</p>
                      <p className="text-sm">{currentResponse}</p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Conversation History */}
          {conversationHistory.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <MessageCircle className="h-5 w-5" />
                  <span>Conversation History</span>
                </CardTitle>
                <CardDescription>{conversationHistory.length} interactions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {conversationHistory.map((interaction, index) => (
                    <div key={index} className="border-l-2 border-muted pl-4 space-y-2">
                      <div className="flex items-start space-x-2">
                        <Mic className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                        <p className="text-sm">"{interaction.query}"</p>
                      </div>
                      <div className="flex items-start space-x-2">
                        <Volume2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-muted-foreground">{interaction.response}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Sample Questions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Try Asking</CardTitle>
              <CardDescription>Sample questions you can ask your smart speaker</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {sampleQueries.map((sample, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    className="h-auto p-4 text-left justify-start bg-transparent"
                    onClick={() => {
                      setCurrentQuery(sample.query)
                      setIsResponding(true)
                      setTimeout(() => {
                        setCurrentResponse(sample.response)
                        setConversationHistory((prev) => [...prev, { query: sample.query, response: sample.response }])
                        setIsResponding(false)
                      }, 2000)
                    }}
                  >
                    <div>
                      <p className="text-sm font-medium">"{sample.query}"</p>
                    </div>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="text-center">
              <CardContent className="p-4">
                <Mic className="h-8 w-8 mx-auto mb-2 text-primary" />
                <h3 className="font-semibold text-sm mb-1">Voice Recognition</h3>
                <p className="text-xs text-muted-foreground">Natural language understanding</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-4">
                <Volume2 className="h-8 w-8 mx-auto mb-2 text-secondary" />
                <h3 className="font-semibold text-sm mb-1">Spoken Responses</h3>
                <p className="text-xs text-muted-foreground">Clear audio explanations</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-4">
                <MessageCircle className="h-8 w-8 mx-auto mb-2 text-accent" />
                <h3 className="font-semibold text-sm mb-1">Context Aware</h3>
                <p className="text-xs text-muted-foreground">Remembers your documents</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
