"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { Send, Bot, User, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useAppStore } from "@/lib/store"
import { aiResponses } from "@/lib/email-data"
import { cn } from "@/lib/utils"
import { format } from "date-fns"

export function ChatPage() {
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { chatMessages, addChatMessage } = useAppStore()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [chatMessages])

  const handleSend = async () => {
    if (!input.trim()) return

    addChatMessage({ role: "user", content: input })
    setInput("")
    setIsTyping(true)

    setTimeout(
      () => {
        const response = aiResponses[Math.floor(Math.random() * aiResponses.length)]
        addChatMessage({ role: "assistant", content: response })
        setIsTyping(false)
      },
      1000 + Math.random() * 1000,
    )
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="h-[calc(100vh-112px)] flex flex-col bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
      <div className="p-4 border-b border-zinc-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div>
          <h2 className="font-semibold text-white">Email Agent</h2>
          <p className="text-xs text-zinc-400">AI-powered email assistant</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-xs text-green-400">Online</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {chatMessages.map((message, index) => (
          <div
            key={message.id}
            className={cn("flex gap-3 animate-slide-up", message.role === "user" ? "flex-row-reverse" : "")}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div
              className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                message.role === "assistant" ? "bg-gradient-to-br from-indigo-500 to-cyan-400" : "bg-zinc-700",
              )}
            >
              {message.role === "assistant" ? (
                <Sparkles className="w-4 h-4 text-white" />
              ) : (
                <User className="w-4 h-4 text-indigo-400" />
              )}
            </div>

            <div
              className={cn(
                "max-w-[80%] p-4 rounded-2xl",
                message.role === "assistant" ? "bg-zinc-800 border border-zinc-700" : "bg-indigo-600",
              )}
            >
              <p className="text-sm text-zinc-200 leading-relaxed">{message.content}</p>
              <p className="text-[10px] text-zinc-500 mt-2">{format(new Date(message.timestamp), "p")}</p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="bg-zinc-800 border border-zinc-700 p-4 rounded-2xl">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" />
                <span
                  className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                />
                <span
                  className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-4 border-t border-zinc-800">
        <div className="flex gap-3">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask me anything about your emails..."
            className="flex-1 min-h-[48px] max-h-32 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500 rounded-xl resize-none"
            rows={1}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
