"use client"

import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { Heart, ShoppingCart, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useStore } from "@/lib/store/use-store"
import type { Product } from "@/lib/types"
import { motion } from "framer-motion"
import { translations } from "@/lib/i18n/translations"

interface ProductCardProps {
  product: Product
  locale: "en" | "tr"
}

export function ProductCard({ product, locale }: ProductCardProps) {
  const { addToCart, addToFavorites, removeFromFavorites, isFavorite } = useStore()
  const favorite = isFavorite(product.id)

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    if (favorite) {
      removeFromFavorites(product.id)
    } else {
      addToFavorites(product.id)
    }
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart(product)
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const t = translations[locale];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Link href={`/${locale}/products/${product.slug}`}>
        <Card className="group relative overflow-hidden transition-all hover:shadow-lg">
          <div className="relative aspect-square overflow-hidden bg-muted">
            <Image
              src={product.images[0] || "/next-transparent.svg"}
              alt={product.name}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
            {discount > 0 && (
              <Badge className="absolute left-2 top-2 bg-destructive text-white">-{discount}%</Badge>
            )}
            <Button
              size="icon"
              variant={favorite ? "default" : "secondary"}
              className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100"
              onClick={handleFavoriteClick}
            >
              <Heart className={favorite ? "fill-current" : ""} size={18} />
            </Button>
          </div>
          <CardContent className="p-4">
            <p className="text-xs text-muted-foreground">{product.brand}</p>
            <h3 className="mt-1 line-clamp-2 text-balance text-sm font-semibold">{product.name}</h3>
            <div className="mt-2 flex items-center gap-1">
              <div className="flex items-center">
                <Star className="fill-primary text-primary" size={14} />
                <span className="ml-1 text-xs font-medium">{product.rating}</span>
              </div>
              <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-lg font-bold">{product.price.toFixed(2)} TL</span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">{product.originalPrice.toFixed(2)} TL</span>
              )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {product.stock > 0
                ? t.product.inStock
                : t.product.outOfStock}
            </p>
          </CardContent>
          <CardFooter className="p-4 pt-0">
            <Button className="w-full" onClick={handleAddToCart} disabled={product.stock === 0}>
              <ShoppingCart size={16} className="mr-2" />
              {t.common.addToCart}
            </Button>
          </CardFooter>
        </Card>
      </Link>
    </motion.div>
  )
}
