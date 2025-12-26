"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ShoppingCart, Heart, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { useStore } from "@/lib/store/use-store"
import { ThemeToggle } from "@/components/theme-toggle"
import { LanguageToggle } from "@/components/language-toggle"

interface HeaderProps {
  locale: "en" | "tr"
}

export function Header({ locale }: HeaderProps) {
  const pathname = usePathname()
  const { getCartItemsCount, favorites } = useStore()
  const cartCount = getCartItemsCount()

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
        <Link href={`/${locale}`} className="flex items-center gap-1">
          <div className="flex h-9 w-10 items-center justify-center bg-primary text-primary-foreground -rotate-15">
            Next
          </div>
          <span className="font-bold">Shopping</span>
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageToggle locale={locale} />

          <Link href={`/${locale}/favorites`}>
            <Button variant="ghost" size="icon" className="relative">
              <Heart size={20} />
              {favorites.length > 0 && (
                <Badge variant="destructive" className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs">
                  {favorites.length}
                </Badge>
              )}
            </Button>
          </Link>

          <Link href={`/${locale}/cart`}>
            <Button variant="ghost" size="icon" className="relative">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <Badge variant="destructive" className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 text-xs">
                  {cartCount}
                </Badge>
              )}
            </Button>
          </Link>

          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu size={20} />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
