"use client"

import { use } from "react"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useStore } from "@/lib/store/use-store"
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react"
import { translations } from "@/lib/i18n/translations"
import { Footer } from "@/components/footer"

export default function CartPage({
  params,
}: {
  params: Promise<{ locale: "en" | "tr" }>
}) {
  const { locale } = use(params)
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useStore()

  const subtotal = getCartTotal()
  const shipping = subtotal > 0 ? 10 : 0
  const total = subtotal + shipping
  const t = translations[locale];

  if (cart.length === 0) {
    return (
      <div className="min-h-screen">
        <Header locale={locale} />
        <main className="container mx-auto px-4 py-16">
          <div className="flex flex-col items-center justify-center gap-4">
            <ShoppingBag size={64} className="text-muted-foreground" />
            <h2 className="text-2xl font-bold">{t.cart.empty}</h2>
            <p className="text-muted-foreground">
              {t.cart.addSomeProductsToGetStarted}
            </p>
            <Link href={`/${locale}/products`}>
              <Button size="lg" className="mt-4 cursor-pointer">
                {t.cart.continueShopping}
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
        <h1 className="mb-8 text-3xl font-bold">{t.cart.title}</h1>
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div key={item.id}>
                      <div className="flex gap-4">
                        <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg bg-muted">
                          <Image
                            src={item.images[0] || "/next.svg"}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="96px"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <Link
                              href={`/${locale}/products/${item.slug}`}
                              className="font-semibold hover:text-primary"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-1 text-sm text-muted-foreground">{item.brand}</p>
                          </div>

                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-transparent"
                                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                disabled={item.quantity <= 1}
                              >
                                <Minus size={14} />
                              </Button>
                              <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-8 w-8 bg-transparent"
                                onClick={() => updateQuantity(item.id, Math.min(item.stock, item.quantity + 1))}
                                disabled={item.quantity >= item.stock}
                              >
                                <Plus size={14} />
                              </Button>
                            </div>

                            <span className="text-lg font-bold">{(item.price * item.quantity).toFixed(2)} TL</span>

                            <Button
                              variant="ghost"
                              size="icon"
                              className="ml-auto text-destructive hover:text-destructive"
                              onClick={() => removeFromCart(item.id)}
                            >
                              <Trash2 size={18} />
                            </Button>
                          </div>
                        </div>
                      </div>
                      <Separator className="mt-4" />
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="mt-4 bg-transparent" onClick={clearCart}>
                  {t.cart.clearCart}
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <h2 className="mb-4 text-xl font-bold">{t.common.orderSummary}</h2>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t.common.subtotal}</span>
                    <span className="font-medium">{subtotal.toFixed(2)} TL</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{t.common.shipping}</span>
                    <span className="font-medium">{shipping.toFixed(2)} TL</span>
                  </div>
                  <Separator className="my-4" />
                  <div className="flex justify-between text-lg font-bold">
                    <span>{t.common.total}</span>
                    <span>{total.toFixed(2)} TL</span>
                  </div>
                </div>

                <Button size="lg" className="mt-6 w-full">
                  {t.cart.proceedToCheckout}
                </Button>

                <Link href={`/${locale}/products`}>
                  <Button variant="outline" size="lg" className="mt-2 w-full bg-transparent">
                    {t.cart.continueShopping}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}