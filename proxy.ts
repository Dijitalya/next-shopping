import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname

  // Check if pathname is missing locale
  const pathnameIsMissingLocale = ["/en", "/tr"].every((locale) => !pathname.startsWith(locale) && pathname !== locale)

  if (pathnameIsMissingLocale) {
    // Redirect to /en by default
    return NextResponse.redirect(new URL(`/en${pathname}`, request.url))
  }
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
}
