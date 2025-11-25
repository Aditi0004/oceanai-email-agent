"use client"

import { create } from "zustand"
import { mockEmails, defaultPromptConfig } from "./email-data"
import type { Email, Draft, ChatMessage, PromptConfig, EmailCategory } from "./email-data"

interface AppState {
  emails: Email[]
  selectedEmail: Email | null
  drafts: Draft[]
  chatMessages: ChatMessage[]
  promptConfig: PromptConfig
  searchQuery: string
  categoryFilter: EmailCategory | "all"
  activeTab: "inbox" | "agent" | "drafts" | "config"
  setSelectedEmail: (email: Email | null) => void
  setSearchQuery: (query: string) => void
  setCategoryFilter: (category: EmailCategory | "all") => void
  setActiveTab: (tab: "inbox" | "agent" | "drafts" | "config") => void
  addChatMessage: (message: Omit<ChatMessage, "id" | "timestamp">) => void
  addDraft: (draft: Omit<Draft, "id" | "timestamp">) => void
  deleteDraft: (id: string) => void
  updatePromptConfig: (config: Partial<PromptConfig>) => void
  markEmailAsRead: (id: string) => void
  processEmails: () => void
}

export const useAppStore = create<AppState>((set, get) => ({
  emails: mockEmails,
  selectedEmail: null,
  drafts: [],
  chatMessages: [
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your Email Productivity Agent. I can help you manage your inbox, categorize emails, extract action items, and draft responses. How can I assist you today?",
      timestamp: new Date().toISOString(),
    },
  ],
  promptConfig: defaultPromptConfig,
  searchQuery: "",
  categoryFilter: "all",
  activeTab: "inbox",

  setSelectedEmail: (email) => set({ selectedEmail: email }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setCategoryFilter: (category) => set({ categoryFilter: category }),
  setActiveTab: (tab) => set({ activeTab: tab }),

  addChatMessage: (message) =>
    set((state) => ({
      chatMessages: [
        ...state.chatMessages,
        {
          ...message,
          id: crypto.randomUUID(),
          timestamp: new Date().toISOString(),
        },
      ],
    })),

  addDraft: (draft) =>
    set((state) => ({
      drafts: [
        ...state.drafts,
        {
          ...draft,
          id: crypto.randomUUID(),
          timestamp: new Date().toISOString(),
        },
      ],
    })),

  deleteDraft: (id) =>
    set((state) => ({
      drafts: state.drafts.filter((d) => d.id !== id),
    })),

  updatePromptConfig: (config) =>
    set((state) => ({
      promptConfig: { ...state.promptConfig, ...config },
    })),

  markEmailAsRead: (id) =>
    set((state) => ({
      emails: state.emails.map((e) => (e.id === id ? { ...e, read: true } : e)),
    })),

  processEmails: () => {
    const { addChatMessage } = get()
    addChatMessage({
      role: "assistant",
      content:
        "Processing your emails... I've analyzed all incoming messages and updated their categories. Found 4 important emails, 2 to-do items, 2 newsletters, and 1 spam message filtered.",
    })
  },
}))
