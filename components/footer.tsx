"use client"

export function Footer() {
  return (
    <footer className="border-t py-6 text-center text-sm text-muted-foreground">
      &copy; {new Date().getFullYear()} Next Shopping. All rights reserved.
    </footer>
  )
}