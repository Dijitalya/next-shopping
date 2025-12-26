"use client"

import { use, useState, useMemo } from "react"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { ProductFilters } from "@/components/product-filters"
import { products } from "@/lib/data/products"
import type { SortOption } from "@/lib/types"
import { useSearchParams } from "next/navigation"
import { useStore } from "@/lib/store/use-store"
import { translations } from "@/lib/i18n/translations"
import { Footer } from "@/components/footer"

export default function ProductsPage({
  params,
}: {
  params: Promise<{ locale: "en" | "tr" }>
}) {
  const { locale } = use(params)
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category")
  const { searchQuery } = useStore()

  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "all")
  const [sortOption, setSortOption] = useState<SortOption>("price-asc")
  const t = translations[locale]

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = [...products]

    if (selectedCategory !== "all") {
      filtered = filtered.filter((p) => p.category === selectedCategory)
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query),
      )
    }

    filtered.sort((a, b) => {
      switch (sortOption) {
        case "price-asc":
          return a.price - b.price
        case "price-desc":
          return b.price - a.price
        case "rating":
          return b.rating - a.rating
        case "newest":
          return Number.parseInt(b.id) - Number.parseInt(a.id)
        default:
          return 0
      }
    })

    return filtered
  }, [selectedCategory, sortOption, searchQuery])

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.product.allProducts,
    description: t.product.browseOurCompleteCollectionOfProducts,
    numberOfItems: filteredAndSortedProducts.length,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="min-h-screen">
        <Header locale={locale} />
        <main className="container mx-auto px-4 py-8">
          <h1 className="mb-6 text-3xl font-bold">{t.product.allProducts}</h1>

          <ProductFilters
            onSortChange={setSortOption}
            onCategoryChange={setSelectedCategory}
            selectedCategory={selectedCategory}
            locale={locale}
          />

          <div className="mt-8">
            <p className="mb-4 text-sm text-muted-foreground">
              {t.filters.showing} {filteredAndSortedProducts.length}{" "}
              {t.common.products}
              {searchQuery && (
                <span>
                  {" "}
                  {t.common.for} "<strong>{searchQuery}</strong>"
                </span>
              )}
            </p>
            {filteredAndSortedProducts.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-lg text-muted-foreground">
                  {t.product.noProductsFound}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} locale={locale} />
                ))}
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </>
  )
}