import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product, CartItem, ThemeMode } from "../types"

interface StoreState {
  // Favorites
  favorites: string[]
  addToFavorites: (productId: string) => void
  removeFromFavorites: (productId: string) => void
  isFavorite: (productId: string) => boolean

  // Cart
  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
  getCartItemsCount: () => number

  // Theme
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void

  // Search
  searchQuery: string
  setSearchQuery: (query: string) => void
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Favorites
      favorites: [],
      addToFavorites: (productId) =>
        set((state) => ({
          favorites: [...state.favorites, productId],
        })),
      removeFromFavorites: (productId) =>
        set((state) => ({
          favorites: state.favorites.filter((id) => id !== productId),
        })),
      isFavorite: (productId) => get().favorites.includes(productId),

      // Cart
      cart: [],
      addToCart: (product) =>
        set((state) => {
          const existingItem = state.cart.find((item) => item.id === product.id)
          if (existingItem) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
              ),
            }
          }
          return {
            cart: [...state.cart, { ...product, quantity: 1 }],
          }
        }),
      removeFromCart: (productId) =>
        set((state) => ({
          cart: state.cart.filter((item) => item.id !== productId),
        })),
      updateQuantity: (productId, quantity) =>
        set((state) => ({
          cart: state.cart.map((item) => (item.id === productId ? { ...item, quantity } : item)),
        })),
      clearCart: () => set({ cart: [] }),
      getCartTotal: () => get().cart.reduce((total, item) => total + item.price * item.quantity, 0),
      getCartItemsCount: () => get().cart.reduce((total, item) => total + item.quantity, 0),

      // Theme
      theme: "system",
      setTheme: (theme) => set({ theme }),

      // Search
      searchQuery: "",
      setSearchQuery: (query) => set({ searchQuery: query }),
    }),
    {
      name: "shopping-store",
    },
  ),
)
