import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { products } from "@/lib/data/products"
import { categories } from "@/lib/data/categories"
import { ProductCard } from "@/components/product-card"
import { ArrowRight } from "lucide-react"
import { Footer } from "@/components/footer"
import { translations } from "@/lib/i18n/translations"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: "en" | "tr" }>
}): Promise<Metadata> {
  const { locale } = await params

  const t = translations[locale]

  const title = t.meta.title
  const description = t.meta.description
  
  return {
    title,
    description,
    keywords: t.meta.keywords,
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale === "en" ? "en_US" : "tr_TR",
      alternateLocale: locale === "en" ? "tr_TR" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        tr: "/tr",
      },
    },
  }
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: "en" | "tr" }>
}) {
  const { locale } = await params
  const featuredProducts = products.slice(0, 8)

  const t = translations[locale]

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Next Shopping",
    description: t.home.heroDescription,
    url: `https://example.com/${locale}`,
    potentialAction: {
      "@type": "SearchAction",
      target: `https://example.com/${locale}/products?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="min-h-screen">
        <Header locale={locale} />
        <main className="container mx-auto px-4 py-8">
          <section
            className="mb-16 rounded-lg bg-gradient-to-r from-primary/10 to-accent/10 p-8 md:p-12"
            style={{
              backgroundImage: "url('/banner.jpg')",
              backgroundPosition: "top right",
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
            }}
          >
            <div className="max-w-2xl">
              <h1 className="text-balance text-4xl font-bold tracking-tight md:text-5xl">
                {t.home.welcomeToNextShopping}
              </h1>
              <p className="mt-4 text-pretty text-lg text-muted-foreground">
                {t.home.heroDescription}
              </p>
              <Link href={`/${locale}/products`}>
                <Button size="lg" className="mt-6">
                  {t.common.shopNow}
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              </Link>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="mb-6 text-2xl font-bold">
              {t.common.shopByCategory}
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/${locale}/products?category=${category.slug}`}
                  className="flex flex-col items-center gap-2 rounded-lg border bg-card p-4 transition-colors hover:bg-accent"
                >
                  <span className="text-3xl">{category.icon}</span>
                  <span className="text-center text-xs font-medium">{category.name}</span>
                </Link>
              ))}
            </div>
          </section>

          <section>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">{t.common.featuredProducts}</h2>
              <Link href={`/${locale}/products`}>
                <Button variant="ghost">
                  {t.common.viewAll}
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} locale={locale} />
              ))}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  )
}