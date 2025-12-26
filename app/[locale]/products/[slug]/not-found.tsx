import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[50vh] flex-col items-center justify-center px-4 py-16">
      <h2 className="text-4xl font-bold">Product Not Found</h2>
      <p className="mt-4 text-muted-foreground">The product you're looking for doesn't exist.</p>
      <Link href="/en/products">
        <Button className="mt-8">View All Products</Button>
      </Link>
    </div>
  )
}
