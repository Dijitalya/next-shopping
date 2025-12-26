"use client"

import { use } from "react"
import { Header } from "@/components/header"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { useStore } from "@/lib/store/use-store"
import { products } from "@/lib/data/products"
import { Heart } from "lucide-react"
import Link from "next/link"
import { translations } from "@/lib/i18n/translations"
import { Footer } from "@/components/footer"

export default function FavoritesPage({
  params,
}: {
  params: Promise<{ locale: "en" | "tr" }>
}) {
  const { locale } = use(params)
  const { favorites } = useStore()
  const t = translations[locale]

  const favoriteProducts = products.filter((product) => favorites.includes(product.id))

  if (favoriteProducts.length === 0) {
    return (
      <div className="min-h-screen">
        <Header locale={locale} />
        <main className="container mx-auto px-4 py-16">
          <div className="flex flex-col items-center justify-center gap-4">
            <Heart size={64} className="text-muted-foreground" />
            <h2 className="text-2xl font-bold">{t.favorites.empty}</h2>
            <p className="text-muted-foreground">
              {t.favorites.startAddingProductsToYourFavorites}
            </p>
            <Link href={`/${locale}/products`}>
              <Button size="lg" className="mt-4">
                {t.common.browseProducts}
              </Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <Header locale={locale} />
      <main className="container mx-auto px-4 py-8">
        <h1 className="mb-8 text-3xl font-bold">{t.favorites.title}</h1>

        <p className="mb-6 text-sm text-muted-foreground">
          {favoriteProducts.length} {favoriteProducts.length === 1 ? t.common.product : t.common.product_s}
        </p>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {favoriteProducts.map((product) => (
            <ProductCard key={product.id} product={product} locale={locale} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
