"use client"

import { Zap, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAppStore } from "@/lib/store"

export function Header() {
  const { processEmails } = useAppStore()

  return (
    <header className="sticky top-0 z-40 h-16 bg-zinc-900/80 backdrop-blur-sm border-b border-zinc-800">
      <div className="h-full px-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Email Dashboard</h2>
          <p className="text-xs text-zinc-400">Manage your inbox with AI assistance</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="relative p-2 rounded-xl hover:bg-zinc-800 transition-colors">
            <Bell className="w-5 h-5 text-zinc-400" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-indigo-500 rounded-full" />
          </button>

          <Button
            onClick={processEmails}
            className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl px-4 font-medium"
          >
            <Zap className="w-4 h-4 mr-2" />
            Process Emails
          </Button>
        </div>
      </div>
    </header>
  )
}
