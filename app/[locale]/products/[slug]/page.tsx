import { notFound } from "next/navigation"
import { Header } from "@/components/header"
import { ProductDetailClient } from "@/components/product-detail-client"
import { products } from "@/lib/data/products"
import { Metadata } from "next"
import { Footer } from "@/components/footer"

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: "en" | "tr" }>
}): Promise<Metadata> {
  const { slug, locale } = await params
  const product = products.find((p) => p.slug === slug)

  if (!product) {
    return {
      title: "Product Not Found",
    }
  }

  return {
    title: `${product.name} - ${product.brand} | Next Shopping`,
    description: product.description,
    keywords: `${product.name}, ${product.brand}, ${product.category}, buy online`,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images.map((img) => ({ url: img })),
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.description,
      images: [product.images[0]],
    },
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string; locale: "en" | "tr" }>
}) {
  const { slug, locale } = await params
  const product = products.find((p) => p.slug === slug)

  if (!product) {
    notFound()
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "USD",
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: product.seller,
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    image: product.images,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="min-h-screen">
        <Header locale={locale} />
        <ProductDetailClient product={product} locale={locale} />
        <Footer />
      </div>
    </>
  )
}
