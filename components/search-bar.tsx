"use client"

import { useState, useEffect } from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useStore } from "@/lib/store/use-store"

interface SearchBarProps {
  locale: "en" | "tr"
  onSearch?: (query: string) => void
}

export function SearchBar({ locale, onSearch }: SearchBarProps) {
  const { searchQuery, setSearchQuery } = useStore()
  const [localQuery, setLocalQuery] = useState(searchQuery)

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      setSearchQuery(localQuery)
      onSearch?.(localQuery)
    }, 300)

    return () => clearTimeout(debounceTimer)
  }, [localQuery, setSearchQuery, onSearch])

  const handleClear = () => {
    setLocalQuery("")
    setSearchQuery("")
    onSearch?.("")
  }

  return (
    <div className="relative w-full">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
      <Input
        type="search"
        placeholder={locale === "en" ? "Search products..." : "Ürün ara..."}
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        className="pl-10 pr-10"
      />
      {localQuery && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-1 top-1/2 h-7 w-7 -translate-y-1/2"
          onClick={handleClear}
        >
          <X size={16} />
        </Button>
      )}
    </div>
  )
}
