"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Phone,
  PhoneCall,
  Volume2,
  RotateCcw,
  Languages,
  MessageSquare,
  PhoneOff,
  Mic,
  MicOff,
  Speaker,
  Signal,
  Wifi,
  Battery,
} from "lucide-react"

export default function VoiceHotline() {
  const [callState, setCallState] = useState<"idle" | "calling" | "connected" | "speaking" | "ended">("idle")
  const [currentMessage, setCurrentMessage] = useState("")
  const [messageIndex, setMessageIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isSpeakerOn, setIsSpeakerOn] = useState(false)

  const voiceMessages = [
    {
      id: 1,
      text: "Hello! I've analyzed your rental agreement. I found one concerning clause about late fees.",
      hindi: "नमस्ते! मैंने आपके किराया समझौते का विश्लेषण किया है। मुझे देर से फीस के बारे में एक चिंताजनक खंड मिला है।",
      duration: 4000,
    },
    {
      id: 2,
      text: "The penalty clause states ₹500 per day for late rent. This is unusually high compared to standard rates.",
      hindi: "दंड खंड में देर से किराए के लिए प्रति दिन ₹500 का उल्लेख है। यह मानक दरों की तुलना में असामान्य रूप से अधिक है।",
      duration: 5000,
    },
    {
      id: 3,
      text: "I recommend negotiating this to a flat fee of ₹1000-2000 or 5% of monthly rent, whichever is lower.",
      hindi: "मैं इसे ₹1000-2000 की फ्लैट फीस या मासिक किराए के 5% पर बातचीत करने की सिफारिश करता हूं, जो भी कम हो।",
      duration: 5000,
    },
  ]

  const startCall = () => {
    setCallState("calling")
    setTimeout(() => {
      setCallState("connected")
      setTimeout(() => {
        setCallState("speaking")
        playMessages()
      }, 1000)
    }, 2000)
  }

  const playMessages = () => {
    if (messageIndex < voiceMessages.length) {
      setIsPlaying(true)
      setCurrentMessage(voiceMessages[messageIndex].text)

      setTimeout(() => {
        setIsPlaying(false)
        setMessageIndex((prev) => prev + 1)

        setTimeout(() => {
          if (messageIndex + 1 < voiceMessages.length) {
            playMessages()
          } else {
            setCallState("ended")
          }
        }, 1000)
      }, voiceMessages[messageIndex].duration)
    }
  }

  const endCall = () => {
    setCallState("ended")
    setIsPlaying(false)
  }

  const resetCall = () => {
    setCallState("idle")
    setMessageIndex(0)
    setCurrentMessage("")
    setIsPlaying(false)
  }

  return (
    <div className="h-screen bg-black text-white overflow-hidden">
      {/* Phone Status Bar */}
      <div className="flex justify-between items-center px-6 py-2 text-sm">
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

      <div className="flex flex-col h-full">
        {/* Call Header */}
        <div className="text-center py-8">
          {callState !== "idle" && (
            <div className="mb-4">
              <Badge variant="secondary" className="bg-green-600 text-white">
                {callState === "calling" && "Calling..."}
                {callState === "connected" && "Connected"}
                {callState === "speaking" && "00:34"}
                {callState === "ended" && "Call Ended"}
              </Badge>
            </div>
          )}

          <h2 className="text-xl font-light mb-2">
            {callState === "idle" ? "Legal AI Hotline" : "Legal AI Assistant"}
          </h2>
          <p className="text-white/70 text-sm">
            {callState === "idle" && "+91 1800-LEGAL-AI"}
            {callState === "calling" && "Connecting to AI assistant..."}
            {callState === "connected" && "Document analysis ready"}
            {callState === "speaking" && "Speaking..."}
            {callState === "ended" && "Call duration: 2:34"}
          </p>
        </div>

        {/* Contact Avatar */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="w-40 h-40 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mb-6 mx-auto">
              {callState === "idle" && <Phone className="h-20 w-20" />}
              {callState === "calling" && <PhoneCall className="h-20 w-20 animate-pulse" />}
              {(callState === "connected" || callState === "speaking") && (
                <Volume2 className={`h-20 w-20 ${isPlaying ? "animate-pulse" : ""}`} />
              )}
              {callState === "ended" && <PhoneOff className="h-20 w-20 opacity-60" />}
            </div>

            {/* Voice Transcript */}
            {currentMessage && callState === "speaking" && (
              <Card className="bg-white/10 backdrop-blur-sm border-white/20 max-w-sm mx-auto">
                <CardContent className="p-4">
                  <p className="text-sm text-white/90">{currentMessage}</p>
                  {isPlaying && (
                    <div className="flex items-center justify-center space-x-1 mt-3">
                      <div className="w-1 h-4 bg-primary rounded animate-pulse"></div>
                      <div
                        className="w-1 h-3 bg-primary rounded animate-pulse"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-1 h-5 bg-primary rounded animate-pulse"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                      <div
                        className="w-1 h-2 bg-primary rounded animate-pulse"
                        style={{ animationDelay: "0.3s" }}
                      ></div>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Call Controls */}
        <div className="pb-12">
          {callState === "idle" && (
            <div className="flex justify-center">
              <Button size="lg" onClick={startCall} className="h-16 w-16 rounded-full bg-green-600 hover:bg-green-700">
                <PhoneCall className="h-6 w-6" />
              </Button>
            </div>
          )}

          {callState === "calling" && (
            <div className="text-center">
              <Progress value={66} className="w-48 mx-auto mb-4" />
              <p className="text-white/70 text-sm">Analyzing your document...</p>
            </div>
          )}

          {(callState === "connected" || callState === "speaking") && (
            <div className="space-y-6">
              {/* Primary Controls */}
              <div className="flex justify-center space-x-8">
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={() => setIsMuted(!isMuted)}
                  className={`h-16 w-16 rounded-full ${isMuted ? "bg-red-600" : "bg-white/20"}`}
                >
                  {isMuted ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                </Button>

                <Button
                  variant="ghost"
                  size="lg"
                  onClick={endCall}
                  className="h-16 w-16 rounded-full bg-red-600 hover:bg-red-700"
                >
                  <PhoneOff className="h-6 w-6" />
                </Button>

                <Button
                  variant="ghost"
                  size="lg"
                  onClick={() => setIsSpeakerOn(!isSpeakerOn)}
                  className={`h-16 w-16 rounded-full ${isSpeakerOn ? "bg-primary" : "bg-white/20"}`}
                >
                  <Speaker className="h-6 w-6" />
                </Button>
              </div>

              {/* Secondary Controls */}
              <div className="flex justify-center space-x-4">
                <Button variant="ghost" size="sm" className="bg-white/10">
                  <RotateCcw className="h-4 w-4 mr-2" />
                  Replay
                </Button>
                <Button variant="ghost" size="sm" className="bg-white/10">
                  <Languages className="h-4 w-4 mr-2" />
                  Hindi
                </Button>
                <Button variant="ghost" size="sm" className="bg-white/10">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  SMS
                </Button>
              </div>
            </div>
          )}

          {callState === "ended" && (
            <div className="space-y-4">
              <div className="text-center text-white/70 text-sm mb-6">
                <p>Summary sent to your phone</p>
              </div>
              <div className="flex justify-center space-x-4">
                <Button variant="ghost" onClick={resetCall} className="bg-green-600 hover:bg-green-700 h-12 px-6">
                  <PhoneCall className="h-4 w-4 mr-2" />
                  Call Again
                </Button>
                <Button variant="ghost" className="bg-white/20 h-12 px-6">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  View SMS
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
