"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Heart, ShoppingCart, Star, ChevronLeft, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useStore } from "@/lib/store/use-store"
import type { Product } from "@/lib/types"
import { translations } from "@/lib/i18n/translations"

interface ProductDetailClientProps {
  product: Product
  locale: "en" | "tr"
}

export function ProductDetailClient({ product, locale }: ProductDetailClientProps) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addToCart, addToFavorites, removeFromFavorites, isFavorite } = useStore()
  const favorite = isFavorite(product.id)

  const handleFavoriteClick = () => {
    if (favorite) {
      removeFromFavorites(product.id)
    } else {
      addToFavorites(product.id)
    }
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0

  const t = translations[locale];

  return (
    <main className="container mx-auto px-4 py-8">
      <Link
        href={`/${locale}/products`}
        className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
      >
        <ChevronLeft size={16} className="mr-1" />
        {locale === "en" ? "Back to Products" : "Ürünlere Dön"}
      </Link>

      <div className="grid gap-8 md:grid-cols-2">
        {/* Image Gallery */}
        <div className="space-y-4">
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="relative aspect-square overflow-hidden rounded-lg bg-muted"
          >
            <Image
              src={product.images[selectedImage] || "/next.svg"}
              alt={`${product.name} - Image ${selectedImage + 1}`}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            {discount > 0 && (
              <Badge className="absolute left-4 top-4 bg-destructive text-white">-{discount}%</Badge>
            )}
          </motion.div>

          <div className="grid grid-cols-5 gap-2">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`relative aspect-square overflow-hidden rounded-lg border-2 transition-all ${selectedImage === index ? "border-primary" : "border-transparent hover:border-muted-foreground"
                  }`}
              >
                <Image
                  src={image || "/next.svg"}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="20vw"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <div>
            <p className="text-sm text-muted-foreground">{product.brand}</p>
            <h1 className="mt-2 text-balance text-3xl font-bold">{product.name}</h1>

            <div className="mt-4 flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={20}
                    className={star <= Math.round(product.rating) ? "fill-primary text-primary" : "text-muted"}
                  />
                ))}
              </div>
              <span className="text-sm font-medium">{product.rating}</span>
              <span className="text-sm text-muted-foreground">
                ({product.reviewCount} {t.common.reviews})
              </span>
            </div>

            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-4xl font-bold">{product.price.toFixed(2)} TL</span>
              {product.originalPrice && (
                <span className="text-xl text-muted-foreground line-through">{product.originalPrice.toFixed(2)}</span>
              )}
            </div>

            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">{product.description}</p>

            {product.features && product.features.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold">{locale === "en" ? "Features" : "Özellikler"}</h3>
                <ul className="mt-2 space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="mr-2 text-primary">•</span>
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Separator className="my-6" />

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">{t.product.seller}</p>
                <p className="font-medium">{product.seller}</p>
              </div>
              <div>
                <p className="text-muted-foreground">{t.product.brand}</p>
                <p className="font-medium">{product.brand}</p>
              </div>
              <div>
                <p className="text-muted-foreground">{t.product.stock}</p>
                <p className="font-medium">
                  {product.stock > 0
                    ? locale === "en"
                      ? `${product.stock} available`
                      : `${product.stock} adet`
                    : t.common.outOfStock}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-auto pt-8">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </Button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  disabled={quantity >= product.stock}
                >
                  <Plus size={16} />
                </Button>
              </div>

              <Button className="flex-1" size="lg" onClick={handleAddToCart} disabled={product.stock === 0}>
                <ShoppingCart size={20} className="mr-2" />
                {t.common.addToCart}
              </Button>

              <Button variant="outline" size="lg" onClick={handleFavoriteClick}>
                <Heart size={20} className={favorite ? "fill-current" : ""} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
