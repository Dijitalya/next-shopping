// Product and Category Types
export interface Product {
  id: string
  name: string
  slug: string
  brand: string
  price: number
  originalPrice?: number
  stock: number
  description: string
  seller: string
  rating: number
  reviewCount: number
  category: string
  images: string[]
  features?: string[]
}

export interface Category {
  id: string
  name: string
  slug: string
  icon: string
}

export interface CartItem extends Product {
  quantity: number
}

export type SortOption = "price-asc" | "price-desc" | "rating" | "newest"

export type ThemeMode = "light" | "dark" | "auto" | "system"
