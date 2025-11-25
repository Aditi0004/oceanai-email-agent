"use client"

import { Clock, User, FileEdit, CheckCircle2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAppStore } from "@/lib/store"
import { format } from "date-fns"

export function EmailDetail() {
  const { selectedEmail, setSelectedEmail, addDraft, setActiveTab } = useAppStore()

  if (!selectedEmail) {
    return (
      <div className="h-full bg-zinc-900 border border-zinc-800 rounded-xl flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-zinc-800 flex items-center justify-center">
            <FileEdit className="w-8 h-8 text-indigo-400" />
          </div>
          <p className="text-zinc-500">Select an email to view details</p>
        </div>
      </div>
    )
  }

  const handleGenerateDraft = () => {
    const draftBody = `Hi ${selectedEmail.sender.split(" ")[0]},

Thank you for your email regarding "${selectedEmail.subject}".

I've reviewed the details and will get back to you shortly with my thoughts.

Best regards`

    addDraft({
      emailId: selectedEmail.id,
      subject: `Re: ${selectedEmail.subject}`,
      to: selectedEmail.senderEmail,
      body: draftBody,
    })
    setActiveTab("drafts")
  }

  return (
    <div className="h-full bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden flex flex-col">
      <div className="p-6 border-b border-zinc-800">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h2 className="text-xl font-semibold text-white mb-2">{selectedEmail.subject}</h2>
            <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{selectedEmail.sender}</span>
                <span className="text-indigo-400">
                  {"<"}
                  {selectedEmail.senderEmail}
                  {">"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{format(new Date(selectedEmail.timestamp), "PPp")}</span>
              </div>
            </div>
          </div>
          <button
            onClick={() => setSelectedEmail(null)}
            className="p-2 rounded-lg hover:bg-zinc-800 transition-colors lg:hidden"
          >
            <X className="w-5 h-5 text-zinc-500" />
          </button>
        </div>
      </div>

      <div className="flex-1 p-6 overflow-y-auto">
        <pre className="whitespace-pre-wrap font-sans text-zinc-300 text-sm leading-relaxed">{selectedEmail.body}</pre>

        {selectedEmail.actionItems.length > 0 && (
          <div className="mt-6 p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/20">
            <h4 className="font-medium text-indigo-400 mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Action Items
            </h4>
            <ul className="space-y-2">
              {selectedEmail.actionItems.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-zinc-300">
                  <span className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs text-indigo-400 shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-zinc-800">
        <Button
          onClick={handleGenerateDraft}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium"
        >
          <FileEdit className="w-4 h-4 mr-2" />
          Generate Draft Reply
        </Button>
      </div>
    </div>
  )
}
