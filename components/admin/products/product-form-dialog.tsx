"use client"

import { type ReactNode, useEffect, useState } from "react"
import { toast } from "sonner"
import { useAdminStore } from "@/lib/store/use-admin-store"
import type { AdminProduct } from "@/lib/admin/types"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")

interface ProductFormDialogProps {
  trigger: ReactNode
  product?: AdminProduct
}

type FormState = {
  name: string
  slug: string
  sku: string
  brand: string
  category: string
  price: string
  originalPrice: string
  cost: string
  stock: string
  seller: string
  status: AdminProduct["status"]
  description: string
  features: string
  images: string
  attributes: Record<string, string[]>
}

const empty: FormState = {
  name: "",
  slug: "",
  sku: "",
  brand: "",
  category: "",
  price: "",
  originalPrice: "",
  cost: "",
  stock: "",
  seller: "",
  status: "active",
  description: "",
  features: "",
  images: "",
  attributes: {},
}

export function ProductFormDialog({ trigger, product }: ProductFormDialogProps) {
  const { brands, categories, attributes, addProduct, updateProduct } = useAdminStore()
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<FormState>(empty)

  useEffect(() => {
    if (!open) return
    if (product) {
      setForm({
        name: product.name,
        slug: product.slug,
        sku: product.sku,
        brand: product.brand,
        category: product.category,
        price: String(product.price),
        originalPrice: product.originalPrice ? String(product.originalPrice) : "",
        cost: String(product.cost),
        stock: String(product.stock),
        seller: product.seller,
        status: product.status,
        description: product.description,
        features: (product.features ?? []).join("\n"),
        images: product.images.join("\n"),
        attributes: product.attributes ?? {},
      })
    } else {
      setForm(empty)
    }
  }, [open, product])

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }))

  const toggleAttrValue = (attrId: string, valueId: string) => {
    setForm((f) => {
      const current = f.attributes[attrId] ?? []
      const next = current.includes(valueId) ? current.filter((v) => v !== valueId) : [...current, valueId]
      return { ...f, attributes: { ...f.attributes, [attrId]: next } }
    })
  }

  const handleSubmit = () => {
    if (!form.name.trim()) return toast.error("Product name is required")
    if (!form.brand) return toast.error("Please select a brand")
    if (!form.category) return toast.error("Please select a category")
    const price = Number.parseFloat(form.price)
    if (Number.isNaN(price) || price < 0) return toast.error("Enter a valid price")

    const images = form.images
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean)

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim() || slugify(form.name),
      sku: form.sku.trim() || `SKU-${Math.floor(Math.random() * 9000 + 1000)}`,
      brand: form.brand,
      category: form.category,
      price,
      originalPrice: form.originalPrice ? Number.parseFloat(form.originalPrice) : undefined,
      cost: form.cost ? Number.parseFloat(form.cost) : 0,
      stock: form.stock ? Number.parseInt(form.stock, 10) : 0,
      seller: form.seller.trim() || form.brand,
      status: form.status,
      description: form.description.trim(),
      features: form.features.split("\n").map((s) => s.trim()).filter(Boolean),
      images: images.length ? images : ["/diverse-products-still-life.png"],
      attributes: form.attributes,
      rating: product?.rating ?? 0,
      reviewCount: product?.reviewCount ?? 0,
    }

    if (product) {
      updateProduct(product.id, payload)
      toast.success("Product updated")
    } else {
      addProduct(payload)
      toast.success("Product created")
    }
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>{product ? "Edit Product" : "New Product"}</DialogTitle>
          <DialogDescription>
            {product ? "Update product details, pricing, and attributes." : "Add a new product to your catalog."}
          </DialogDescription>
        </DialogHeader>

        <div className="grid max-h-[65vh] gap-5 overflow-y-auto py-2 pr-1">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2 sm:col-span-2">
              <Label htmlFor="p-name">Name</Label>
              <Input
                id="p-name"
                value={form.name}
                onChange={(e) => {
                  set("name", e.target.value)
                  if (!product) set("slug", slugify(e.target.value))
                }}
                placeholder="Product name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="p-slug">Slug</Label>
              <Input id="p-slug" value={form.slug} onChange={(e) => set("slug", e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="p-sku">SKU</Label>
              <Input id="p-sku" value={form.sku} onChange={(e) => set("sku", e.target.value)} placeholder="SKU-0001" />
            </div>
            <div className="grid gap-2">
              <Label>Brand</Label>
              <Select value={form.brand} onValueChange={(v) => set("brand", v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select brand" />
                </SelectTrigger>
                <SelectContent>
                  {brands.map((b) => (
                    <SelectItem key={b.id} value={b.name}>
                      {b.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label>Category</Label>
              <Select value={form.category} onValueChange={(v) => set("category", v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.slug}>
                      {c.icon} {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div className="grid gap-2">
              <Label htmlFor="p-price">Price ($)</Label>
              <Input id="p-price" type="number" value={form.price} onChange={(e) => set("price", e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="p-orig">Compare at ($)</Label>
              <Input
                id="p-orig"
                type="number"
                value={form.originalPrice}
                onChange={(e) => set("originalPrice", e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="p-cost">Cost ($)</Label>
              <Input id="p-cost" type="number" value={form.cost} onChange={(e) => set("cost", e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="p-stock">Stock</Label>
              <Input id="p-stock" type="number" value={form.stock} onChange={(e) => set("stock", e.target.value)} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="p-seller">Seller</Label>
              <Input id="p-seller" value={form.seller} onChange={(e) => set("seller", e.target.value)} />
            </div>
            <div className="grid gap-2">
              <Label>Status</Label>
              <Select value={form.status} onValueChange={(v) => set("status", v as AdminProduct["status"])}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="p-desc">Description</Label>
            <Textarea
              id="p-desc"
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              rows={3}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="p-features">Features (one per line)</Label>
              <Textarea
                id="p-features"
                value={form.features}
                onChange={(e) => set("features", e.target.value)}
                rows={4}
                placeholder={"Feature 1\nFeature 2"}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="p-images">Image URLs (one per line)</Label>
              <Textarea
                id="p-images"
                value={form.images}
                onChange={(e) => set("images", e.target.value)}
                rows={4}
                placeholder={"/image-1.jpg\n/image-2.jpg"}
              />
            </div>
          </div>

          {attributes.length > 0 && (
            <div className="grid gap-3">
              <Label>Attributes</Label>
              <div className="grid gap-3">
                {attributes.map((attr) => (
                  <div key={attr.id} className="rounded-md border p-3">
                    <p className="mb-2 text-sm font-medium">{attr.name}</p>
                    <div className="flex flex-wrap gap-2">
                      {attr.values.map((v) => {
                        const selected = (form.attributes[attr.id] ?? []).includes(v.id)
                        return (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => toggleAttrValue(attr.id, v.id)}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm transition-colors",
                              selected
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-background hover:bg-muted",
                            )}
                          >
                            {attr.type === "color" && v.meta && (
                              <span
                                className="size-3 rounded-full border border-border/50"
                                style={{ backgroundColor: v.meta }}
                              />
                            )}
                            {v.value}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>{product ? "Save changes" : "Create product"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
