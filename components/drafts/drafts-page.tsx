"use client"

import { FileText, Trash2, Clock, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAppStore } from "@/lib/store"
import { formatDistanceToNow } from "date-fns"

export function DraftsPage() {
  const { drafts, deleteDraft } = useAppStore()

  if (drafts.length === 0) {
    return (
      <div className="h-[calc(100vh-112px)] bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-zinc-800 flex items-center justify-center">
            <FileText className="w-10 h-10 text-indigo-400" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">No Drafts Yet</h3>
          <p className="text-zinc-500 max-w-sm">Generate draft replies from emails in your inbox to see them here</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-semibold text-white">Draft Replies</h2>
          <p className="text-sm text-zinc-500">
            {drafts.length} draft{drafts.length !== 1 ? "s" : ""} saved
          </p>
        </div>
      </div>

      <div className="grid gap-4">
        {drafts.map((draft, index) => (
          <div
            key={draft.id}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 animate-slide-up hover:border-zinc-700 transition-all"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex-1">
                <h3 className="font-semibold text-white mb-1">{draft.subject}</h3>
                <div className="flex items-center gap-2 text-sm text-zinc-500">
                  <Mail className="w-3.5 h-3.5" />
                  <span>To: {draft.to}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-xs text-zinc-500">
                  <Clock className="w-3 h-3" />
                  {formatDistanceToNow(new Date(draft.timestamp), { addSuffix: true })}
                </div>
                <Button
                  onClick={() => deleteDraft(draft.id)}
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-zinc-500 hover:text-red-400 hover:bg-red-500/10"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-zinc-800 border border-zinc-700">
              <pre className="whitespace-pre-wrap font-sans text-sm text-zinc-300 leading-relaxed">{draft.body}</pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
