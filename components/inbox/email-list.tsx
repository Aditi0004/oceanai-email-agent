"use client"

import { Mail, Clock, ListTodo } from "lucide-react"
import { useAppStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import type { EmailCategory } from "@/lib/email-data"
import { formatDistanceToNow } from "date-fns"

const categoryStyles: Record<EmailCategory, { bg: string; text: string; label: string }> = {
  important: { bg: "bg-red-500/20", text: "text-red-400", label: "Important" },
  todo: { bg: "bg-amber-500/20", text: "text-amber-400", label: "To-Do" },
  newsletter: { bg: "bg-blue-500/20", text: "text-blue-400", label: "Newsletter" },
  spam: { bg: "bg-zinc-500/20", text: "text-zinc-400", label: "Spam" },
}

export function EmailList() {
  const { emails, selectedEmail, setSelectedEmail, markEmailAsRead, searchQuery, categoryFilter } = useAppStore()

  const filteredEmails = emails.filter((email) => {
    const matchesSearch =
      email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.body.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || email.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  return (
    <div className="flex-1 space-y-2 overflow-y-auto pr-1">
      {filteredEmails.length === 0 ? (
        <div className="text-center py-12 bg-zinc-900 border border-zinc-800 rounded-xl">
          <Mail className="w-12 h-12 mx-auto text-zinc-600 mb-4" />
          <p className="text-zinc-500">No emails found</p>
        </div>
      ) : (
        filteredEmails.map((email, index) => {
          const isSelected = selectedEmail?.id === email.id
          const category = categoryStyles[email.category]

          return (
            <div
              key={email.id}
              onClick={() => {
                setSelectedEmail(email)
                if (!email.read) markEmailAsRead(email.id)
              }}
              className={cn(
                "p-4 bg-zinc-900 border border-zinc-800 rounded-xl cursor-pointer transition-all duration-200 hover:border-zinc-700 animate-slide-up",
                isSelected && "border-indigo-500/50 bg-indigo-500/5",
                !email.read && "border-l-2 border-l-indigo-500",
              )}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn("px-2 py-0.5 text-xs font-medium rounded-full", category.bg, category.text)}>
                      {category.label}
                    </span>
                    {!email.read && <span className="w-2 h-2 bg-indigo-500 rounded-full" />}
                  </div>
                  <h3 className={cn("font-medium truncate mb-1", email.read ? "text-zinc-400" : "text-white")}>
                    {email.subject}
                  </h3>
                  <p className="text-sm text-zinc-500 truncate">{email.sender}</p>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <div className="flex items-center gap-1 text-xs text-zinc-500">
                    <Clock className="w-3 h-3" />
                    {formatDistanceToNow(new Date(email.timestamp), { addSuffix: true })}
                  </div>
                  {email.actionItems.length > 0 && (
                    <div className="flex items-center gap-1 text-xs text-indigo-400">
                      <ListTodo className="w-3 h-3" />
                      {email.actionItems.length} actions
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
