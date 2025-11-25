"use client"

import { EmailFilters } from "./email-filters"
import { EmailList } from "./email-list"
import { EmailDetail } from "./email-detail"

export function InboxPage() {
  return (
    <div className="h-[calc(100vh-112px)] flex gap-4">
      <div className="w-2/5 min-w-[320px] flex flex-col">
        <EmailFilters />
        <EmailList />
      </div>
      <div className="flex-1">
        <EmailDetail />
      </div>
    </div>
  )
}
