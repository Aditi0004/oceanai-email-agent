"use client"

import { Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAppStore } from "@/lib/store"

export function EmailFilters() {
  const { searchQuery, setSearchQuery, categoryFilter, setCategoryFilter } = useAppStore()

  return (
    <div className="flex gap-3 p-4 bg-zinc-900 border border-zinc-800 rounded-xl mb-4">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        <Input
          placeholder="Search emails..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500 rounded-lg"
        />
      </div>

      <Select value={categoryFilter} onValueChange={(v) => setCategoryFilter(v as typeof categoryFilter)}>
        <SelectTrigger className="w-44 bg-zinc-800 border-zinc-700 text-white rounded-lg">
          <Filter className="w-4 h-4 mr-2 text-zinc-500" />
          <SelectValue placeholder="All Categories" />
        </SelectTrigger>
        <SelectContent className="bg-zinc-900 border-zinc-700">
          <SelectItem value="all">All Categories</SelectItem>
          <SelectItem value="important">Important</SelectItem>
          <SelectItem value="todo">To-Do</SelectItem>
          <SelectItem value="newsletter">Newsletter</SelectItem>
          <SelectItem value="spam">Spam</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}
