export type EntityStatus = "active" | "draft" | "archived"

export interface Brand {
  id: string
  name: string
  slug: string
  description?: string
  logo?: string
  website?: string
  featured: boolean
  status: "active" | "inactive"
  createdAt: string
}

export interface AdminCategory {
  id: string
  name: string
  slug: string
  icon: string
  description?: string
  parentId?: string | null
  status: "active" | "inactive"
  createdAt: string
}

export type AttributeType = "text" | "color" | "select" | "number"

export interface AttributeValue {
  id: string
  value: string
  /** Optional metadata, e.g. a hex color for color attributes */
  meta?: string
}

export interface Attribute {
  id: string
  name: string
  slug: string
  type: AttributeType
  description?: string
  values: AttributeValue[]
  createdAt: string
}

export interface AdminProduct {
  id: string
  name: string
  slug: string
  sku: string
  brand: string
  category: string
  price: number
  originalPrice?: number
  cost: number
  stock: number
  seller: string
  status: EntityStatus
  description: string
  features?: string[]
  images: string[]
  /** Map of attributeId -> selected value ids */
  attributes: Record<string, string[]>
  rating: number
  reviewCount: number
  createdAt: string
}

export interface Address {
  line1: string
  city: string
  state: string
  postalCode: string
  country: string
}

export interface Member {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  status: "active" | "blocked"
  group: "regular" | "vip" | "wholesale"
  address?: Address
  joinedAt: string
  lastActiveAt: string
  totalOrders: number
  totalSpent: number
}

export interface OrderItem {
  productId: string
  name: string
  sku: string
  image: string
  price: number
  quantity: number
}

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled" | "refunded"
export type PaymentStatus = "paid" | "unpaid" | "refunded"

export interface Order {
  id: string
  orderNumber: string
  memberId: string
  customerName: string
  customerEmail: string
  items: OrderItem[]
  subtotal: number
  shipping: number
  tax: number
  total: number
  status: OrderStatus
  paymentStatus: PaymentStatus
  paymentMethod: string
  shippingAddress: Address
  notes?: string
  createdAt: string
  updatedAt: string
}

export interface CartLine {
  productId: string
  name: string
  image: string
  price: number
  quantity: number
}

export type CartStatus = "active" | "abandoned" | "converted"

export interface AdminCart {
  id: string
  memberId: string
  customerName: string
  customerEmail: string
  items: CartLine[]
  total: number
  status: CartStatus
  createdAt: string
  updatedAt: string
}

export interface WishlistLine {
  productId: string
  name: string
  image: string
  price: number
  addedAt: string
}

export interface Wishlist {
  id: string
  memberId: string
  customerName: string
  customerEmail: string
  items: WishlistLine[]
  updatedAt: string
}
