"use client"

import { useState } from "react"
import { Settings, Save, RotateCcw, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useAppStore } from "@/lib/store"
import { defaultPromptConfig } from "@/lib/email-data"

const promptFields = [
  {
    key: "categorization" as const,
    label: "Categorization Prompt",
    description: "How the AI categorizes incoming emails",
    icon: "📧",
  },
  {
    key: "actionExtraction" as const,
    label: "Action Item Extraction Prompt",
    description: "How the AI extracts action items from emails",
    icon: "✅",
  },
  {
    key: "autoReply" as const,
    label: "Auto Reply Prompt",
    description: "How the AI generates draft replies",
    icon: "💬",
  },
]

export function ConfigPage() {
  const { promptConfig, updatePromptConfig } = useAppStore()
  const [localConfig, setLocalConfig] = useState(promptConfig)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    updatePromptConfig(localConfig)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleReset = () => {
    setLocalConfig(defaultPromptConfig)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 flex items-center justify-center">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-white">Prompt Configuration</h2>
            <p className="text-sm text-zinc-500">Customize how the AI processes your emails</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onClick={handleReset}
            variant="outline"
            className="bg-transparent border-zinc-700 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-xl"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
          <Button onClick={handleSave} className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl">
            {saved ? (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Saved!
              </>
            ) : (
              <>
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="grid gap-6">
        {promptFields.map((field, index) => (
          <div
            key={field.key}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-2xl">{field.icon}</span>
              <div>
                <h3 className="font-semibold text-white">{field.label}</h3>
                <p className="text-sm text-zinc-500">{field.description}</p>
              </div>
            </div>

            <Textarea
              value={localConfig[field.key]}
              onChange={(e) => setLocalConfig({ ...localConfig, [field.key]: e.target.value })}
              className="min-h-[150px] bg-zinc-800 border-zinc-700 text-zinc-300 placeholder:text-zinc-600 rounded-xl resize-none font-mono text-sm"
              placeholder={`Enter ${field.label.toLowerCase()}...`}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
