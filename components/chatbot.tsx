"use client"

import type React from "react"
import { useState, useRef, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageSquare, X, Send, ChevronDown, Loader2 } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

type Message = {
  id: string
  content: string
  sender: "user" | "bot"
  timestamp: Date
}

// Responses reflect the real Timeline / Projects / Contact data used elsewhere on this site
const botResponses: Record<string, string[]> = {
  greeting: [
    "Hello! I'm Ram's virtual assistant. How can I help you today?",
    "Hi there! I'm here to help you navigate Ram's portfolio. What would you like to know?",
    "Welcome! I can help answer questions about Ram's work and experience. What are you interested in?",
  ],
  skills: [
    "Ram specializes in full-stack development with expertise in React, Next.js, Node.js, and various database technologies. He also has experience with AI/ML tooling like TensorFlow and PyTorch.",
    "Ram's technical skills include frontend development (React, Next.js), backend development (Node.js, Express), database management (MongoDB, PostgreSQL, MySQL), and DevOps (Docker, AWS, CI/CD).",
  ],
  experience: [
    "Ram currently works as a Senior Developer at RunAsh AI, focused on R&D in LLMs, NLP, and video classification. He's also a Senior Developer at Runash Sons of Industries and a Full Stack Developer at Runash DIT Pvt Ltd.",
    "Ram's professional journey spans several roles across the Runash family of companies — from full-stack development to senior/lead engineering and applied AI research.",
  ],
  projects: [
    "Ram has worked on several notable projects, including Runash Son's of Industries (a family-run MSME platform), RunAsh (a live commerce platform), and RunAsh AI (an applied AI research lab). You can view all of them in the Projects section.",
    "Some of Ram's featured projects include an MSME business platform, a live commerce platform called RunAsh, and RunAsh AI — a research lab focused on building responsible AI for humanity.",
  ],
  contact: [
    "You can contact Ram through the contact form in the Contact section. Alternatively, you can email him directly at rammurmu@runash.in.",
    "The best way to reach Ram is through the contact form on this website or via email at rammurmu@runash.in. He's always open to discussing new opportunities and collaborations.",
  ],
  education: [
    "Ram's education includes coursework in Computer Science with a focus on AI and database systems, alongside a background in Commerce from Ranchi University.",
    "Ram's educational background spans both business fundamentals (Intermediate of Commerce, Ranchi University) and computer science, with a focus on software engineering and artificial intelligence.",
  ],
  default: [
    "I'm not sure I understand. Could you rephrase your question?",
    "I don't have information about that yet. Would you like to know about Ram's skills, experience, projects, or how to contact him?",
    "I'm still learning! Could you ask about something related to Ram's portfolio, like his skills, projects, or experience?",
  ],
}

function categorizeQuery(query: string): string {
  const q = query.toLowerCase()

  if (/hi|hello|hey|greetings/i.test(q)) {
    return "greeting"
  } else if (/skills|technologies|tech stack|languages|frameworks|proficient|good at/i.test(q)) {
    return "skills"
  } else if (/experience|work|job|career|professional|company|companies/i.test(q)) {
    return "experience"
  } else if (/projects|portfolio|built|created|developed|applications|apps/i.test(q)) {
    return "projects"
  } else if (/contact|email|phone|reach|message|connect/i.test(q)) {
    return "contact"
  } else if (/education|degree|university|college|school|study|studied/i.test(q)) {
    return "education"
  } else {
    return "default"
  }
}

function getBotResponse(query: string): string {
  const category = categorizeQuery(query)
  const responses = botResponses[category] || botResponses.default
  return responses[Math.floor(Math.random() * responses.length)]
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      content: "Hi there! I'm Ram's virtual assistant. How can I help you today?",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const toggleButtonRef = useRef<HTMLButtonElement>(null)
  const chatWindowRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const closeChat = useCallback(() => {
    setIsOpen(false)
    toggleButtonRef.current?.focus()
  }, [])

  // Escape-to-close + simple focus trap while the chat window is open
  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeChat()
        return
      }

      if (e.key === "Tab" && chatWindowRef.current) {
        const focusable = chatWindowRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
        )
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, closeChat])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      content: inputValue,
      sender: "user",
      timestamp: new Date(),
    }
    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    setTimeout(
      () => {
        const botMessage: Message = {
          id: `bot-${Date.now()}`,
          content: getBotResponse(inputValue),
          sender: "bot",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, botMessage])
        setIsTyping(false)
      },
      1000 + Math.random() * 1000,
    )
  }

  return (
    <>
      {/* Chat button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Button
          ref={toggleButtonRef}
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full shadow-lg bg-orange-500 hover:bg-orange-600 text-white"
          size="icon"
          aria-expanded={isOpen}
          aria-controls="chatbot-window"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
          <span className="sr-only">{isOpen ? "Close chat" : "Open chat"}</span>
        </Button>
      </motion.div>

      {/* Chat window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="chatbot-window"
            ref={chatWindowRef}
            role="dialog"
            aria-modal="true"
            aria-label="Chat with Ram's virtual assistant"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-80 md:w-96 h-[500px] max-h-[calc(100vh-120px)] bg-background border border-border/60 rounded-lg shadow-lg overflow-hidden z-50 flex flex-col"
          >
            {/* Chat header */}
            <div className="p-4 border-b border-border/60 flex items-center justify-between bg-muted/50">
              <div className="flex items-center gap-3">
                <Avatar className="border-2 border-orange-500/20">
                  <AvatarImage src="/rammurmu.jpg" alt="" />
                  <AvatarFallback className="bg-orange-500/10 text-orange-600">RM</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-medium">Ram's Assistant</h3>
                  <p className="text-xs text-muted-foreground">Ask me anything about Ram's portfolio</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={closeChat}>
                <ChevronDown className="h-4 w-4" />
                <span className="sr-only">Minimize chat</span>
              </Button>
            </div>

            {/* Chat messages */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-4"
              role="log"
              aria-live="polite"
              aria-label="Chat messages"
            >
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-lg p-3 ${
                      message.sender === "user" ? "bg-orange-500 text-white" : "bg-muted"
                    }`}
                  >
                    <p>{message.content}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start" role="status" aria-label="Assistant is typing">
                  <div className="max-w-[80%] rounded-lg p-3 bg-muted">
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-current animate-bounce" />
                      <div
                        className="w-2 h-2 rounded-full bg-current animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      />
                      <div
                        className="w-2 h-2 rounded-full bg-current animate-bounce"
                        style={{ animationDelay: "0.4s" }}
                      />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat input */}
            <form onSubmit={handleSubmit} className="p-4 border-t border-border/60 flex gap-2">
              <label htmlFor="chatbot-input" className="sr-only">
                Type your message
              </label>
              <Input
                id="chatbot-input"
                ref={inputRef}
                type="text"
                placeholder="Type your message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="flex-1"
              />
              <Button
                type="submit"
                size="icon"
                disabled={!inputValue.trim() || isTyping}
                className="bg-orange-500 hover:bg-orange-600 text-white disabled:opacity-70"
              >
                {isTyping ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                <span className="sr-only">Send message</span>
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
    }
