"use client"

import type React from "react"

import {
  Inbox,
  MessageSquare,
  FileText,
  Settings,
  Sparkles,
  AlertCircle,
  CheckSquare,
  Newspaper,
  ShieldX,
} from "lucide-react"
import { useAppStore } from "@/lib/store"
import { cn } from "@/lib/utils"

const navItems = [
  { id: "inbox" as const, label: "Inbox", icon: Inbox },
  { id: "agent" as const, label: "Email Agent", icon: MessageSquare },
  { id: "drafts" as const, label: "Drafts", icon: FileText },
  { id: "config" as const, label: "Prompt Config", icon: Settings },
]

export function Sidebar() {
  const { activeTab, setActiveTab, emails } = useAppStore()

  const stats = {
    important: emails.filter((e) => e.category === "important").length,
    todo: emails.filter((e) => e.category === "todo").length,
    newsletter: emails.filter((e) => e.category === "newsletter").length,
    spam: emails.filter((e) => e.category === "spam").length,
  }

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-zinc-900 border-r border-zinc-800 z-50 flex flex-col">
      <div className="p-6 border-b border-zinc-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center animate-glow">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-white text-lg">MailFlow</h1>
            <p className="text-xs text-zinc-400">AI Productivity Agent</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                isActive
                  ? "bg-indigo-500/20 border border-indigo-500/40 text-white"
                  : "text-zinc-400 hover:text-white hover:bg-zinc-800",
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-indigo-400" : "")} />
              <span className="font-medium">{item.label}</span>
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />}
            </button>
          )
        })}
      </nav>

      <div className="p-4 border-t border-zinc-800">
        <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-3 px-2">Quick Stats</h3>
        <div className="grid grid-cols-2 gap-2">
          <StatItem icon={AlertCircle} label="Important" count={stats.important} color="text-red-400" />
          <StatItem icon={CheckSquare} label="To-Do" count={stats.todo} color="text-amber-400" />
          <StatItem icon={Newspaper} label="Newsletter" count={stats.newsletter} color="text-blue-400" />
          <StatItem icon={ShieldX} label="Spam" count={stats.spam} color="text-zinc-500" />
        </div>
      </div>
    </aside>
  )
}

function StatItem({
  icon: Icon,
  label,
  count,
  color,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  count: number
  color: string
}) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-800/50 border border-zinc-700/50">
      <Icon className={cn("w-3.5 h-3.5", color)} />
      <div>
        <p className="text-lg font-semibold text-white leading-none">{count}</p>
        <p className="text-[10px] text-zinc-500">{label}</p>
      </div>
    </div>
  )
}
