"use client"

import dynamic from "next/dynamic"

const Sidebar = dynamic(() => import("@/components/sidebar").then((mod) => ({ default: mod.Sidebar })), { ssr: false })
const Header = dynamic(() => import("@/components/header").then((mod) => ({ default: mod.Header })), { ssr: false })
const InboxPage = dynamic(() => import("@/components/inbox/inbox-page").then((mod) => ({ default: mod.InboxPage })), {
  ssr: false,
})
const ChatPage = dynamic(() => import("@/components/agent/chat-page").then((mod) => ({ default: mod.ChatPage })), {
  ssr: false,
})
const DraftsPage = dynamic(
  () => import("@/components/drafts/drafts-page").then((mod) => ({ default: mod.DraftsPage })),
  { ssr: false },
)
const ConfigPage = dynamic(
  () => import("@/components/config/config-page").then((mod) => ({ default: mod.ConfigPage })),
  { ssr: false },
)

import { useAppStore } from "@/lib/store"

export default function Home() {
  const { activeTab } = useAppStore()

  return (
    <div className="flex min-h-screen bg-zinc-950 text-zinc-100">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Header />
        <main className="p-6">
          {activeTab === "inbox" && <InboxPage />}
          {activeTab === "agent" && <ChatPage />}
          {activeTab === "drafts" && <DraftsPage />}
          {activeTab === "config" && <ConfigPage />}
        </main>
      </div>
    </div>
  )
}
