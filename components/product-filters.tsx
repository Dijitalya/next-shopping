"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import type { SortOption } from "@/lib/types"
import { categories } from "@/lib/data/categories"

interface ProductFiltersProps {
  onSortChange: (sort: SortOption) => void
  onCategoryChange: (category: string) => void
  selectedCategory: string
  locale: "en" | "tr"
}

export function ProductFilters({ onSortChange, onCategoryChange, selectedCategory, locale }: ProductFiltersProps) {
  const [sortOption, setSortOption] = useState<SortOption>("price-asc")

  const handleSortChange = (value: SortOption) => {
    setSortOption(value)
    onSortChange(value)
  }

  const sortOptions = [
    {
      value: "price-asc" as const,
      label: locale === "en" ? "Price: Low to High" : "Fiyat: Düşükten Yükseğe",
    },
    {
      value: "price-desc" as const,
      label: locale === "en" ? "Price: High to Low" : "Fiyat: Yüksekten Düşüğe",
    },
    { value: "rating" as const, label: locale === "en" ? "Rating" : "Puan" },
    { value: "newest" as const, label: locale === "en" ? "Newest" : "En Yeni" },
  ]

  return (
    <div className="flex flex-col gap-4 rounded-lg border bg-card p-4 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-2">
          <Label htmlFor="category" className="text-sm font-medium">
            {locale === "en" ? "Category" : "Kategori"}
          </Label>
          <Select value={selectedCategory} onValueChange={onCategoryChange}>
            <SelectTrigger id="category" className="w-full sm:w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{locale === "en" ? "All Categories" : "Tüm Kategoriler"}</SelectItem>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.slug}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="sort" className="text-sm font-medium">
            {locale === "en" ? "Sort By" : "Sırala"}
          </Label>
          <Select value={sortOption} onValueChange={handleSortChange}>
            <SelectTrigger id="sort" className="w-full sm:w-[200px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {selectedCategory !== "all" && (
        <Button variant="outline" onClick={() => onCategoryChange("all")} size="sm">
          {locale === "en" ? "Clear Filters" : "Filtreleri Temizle"}
        </Button>
      )}
    </div>
  )
}
