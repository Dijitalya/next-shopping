# Architecture Documentation

## Overview

Next Shopping is a modern e-commerce application built with Next.js 16 App Router, implementing best practices for performance, SEO, and maintainability.

## Key Design Decisions

### 1. Rendering Strategy

**Server Components First Approach**
- Pages and layouts use React Server Components (RSC) by default
- Client Components only when interactivity is required (cart, favorites, search)
- Product detail pages are statically generated (SSG) for optimal performance

**Benefits:**
- Reduced JavaScript bundle size
- Improved SEO with server-rendered content
- Faster Time to Interactive (TTI)

### 2. State Management

**Zustand for Global State**
- Lightweight alternative to Redux with minimal boilerplate
- Persistent storage with zustand/middleware
- Type-safe with TypeScript

**State Organization:**
```typescript
interface StoreState {
  // Cart management
  cart: CartItem[]
  addToCart, removeFromCart, updateQuantity, clearCart
  
  // Favorites management  
  favorites: string[]
  addToFavorites, removeFromFavorites, isFavorite
  
  // UI state
  theme: ThemeMode
  searchQuery: string
}
```

### 3. Internationalization (i18n)

**URL-based Routing**
- `/en` and `/tr` route prefixes
- Middleware handles locale detection and redirection
- Translation strings in centralized file

**Implementation:**
```typescript
// proxy.ts (Next.js 16 middleware)
export function proxy(request: NextRequest) {
  // Redirect to /en if no locale in path
}
```

### 4. Data Layer

**Mock Data Structure**
- 100 products across 10 categories
- Each product has 5 images
- Normalized structure for efficient lookups

**Future Migration Path:**
```typescript
// Current: Mock data
import { products } from '@/lib/data/products'

// Future: API calls
async function getProducts() {
  const res = await fetch('/api/products')
  return res.json()
}
```

### 5. Component Architecture

**Atomic Design Principles**

```
components/
├── ui/              # Atoms (shadcn/ui primitives)
├── product-card     # Molecules (composed UI)
├── header           # Organisms (complex components)
└── pages/           # Templates (full pages)
```

**Separation of Concerns:**
- Presentational vs Container components
- Server Components for data fetching
- Client Components for interactivity

### 6. Performance Optimizations

**Code Splitting**
- Route-based: Automatic with Next.js App Router
- Component-based: Dynamic imports for heavy components

**Image Optimization**
- next/image for automatic optimization
- Lazy loading with intersection observer
- Responsive images with srcset

**Memoization**
```typescript
// Product filtering with useMemo
const filteredProducts = useMemo(() => {
  return products.filter(/* filters */)
}, [dependencies])
```

### 7. SEO Strategy

**Technical SEO**
- Dynamic metadata generation
- Open Graph tags for social sharing
- JSON-LD structured data
- Sitemap and robots.txt

**Content Strategy**
- Semantic HTML with proper heading hierarchy
- Descriptive alt text for images
- Internal linking structure

### 8. Testing Strategy

**Unit Tests**
- Zustand store logic
- Utility functions
- Component rendering

**Integration Tests**
- User workflows (add to cart, checkout)
- Filter and search functionality

**E2E Tests (Future)**
- Critical user paths
- Cross-browser testing

## File Organization

```
app/
├── [locale]/                 # Internationalized routes
│   ├── page.tsx              # Home (Server Component)
│   ├── products/
│   │   ├── page.tsx          # Product list (Client Component)
│   │   └── [slug]/
│   │       └── page.tsx      # Product detail (SSG)
│   ├── cart/                 # Cart (Client Component)
│   └── favorites/            # Favorites (Client Component)
├── layout.tsx                # Root layout
└── globals.css               # Global styles

components/
├── ui/                       # shadcn/ui components
├── header.tsx                # Navigation
├── product-card.tsx          # Product display
└── [feature]-[component].tsx # Feature-specific components

lib/
├── types.ts                  # TypeScript definitions
├── utils.ts                  # Utility functions
├── data/                     # Mock data
├── store/                    # Zustand store
└── i18n/                     # Translations
```

## Data Flow

```
┌─────────────────┐
│  User Action    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│ Component Event │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Zustand Store  │ ──────► Local Storage (persist)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  UI Re-render   │
└─────────────────┘
```

## Theme System

**CSS Variables Approach**
```css
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  /* ... */
}

.dark {
  --background: oklch(0.145 0 0);
  --foreground: oklch(0.985 0 0);
  /* ... */
}
```

**Benefits:**
- Easy theme switching
- No JavaScript required for styling
- Supports system preference

## Security Considerations

**Client-Side Security**
- Input sanitization for search queries
- XSS prevention with React's built-in escaping
- No sensitive data in localStorage

**Future Enhancements:**
- CSRF protection for API routes
- Rate limiting on search
- Content Security Policy (CSP)

## Scalability

**Current Limitations:**
- Mock data stored in memory
- No pagination on product list
- No caching strategy

**Scaling Path:**
1. Add database (PostgreSQL/MongoDB)
2. Implement API routes with caching
3. Add pagination and infinite scroll
4. Implement CDN for images
5. Add search indexing (Algolia/ElasticSearch)

## Accessibility

**WCAG 2.1 Level AA Compliance**
- Semantic HTML
- Keyboard navigation
- ARIA labels and roles
- Color contrast ratios
- Focus indicators
- Screen reader support

## Browser Support

**Target Browsers:**
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

**Progressive Enhancement:**
- Core functionality works without JavaScript
- Enhanced experience with JavaScript enabled
- Fallbacks for older browsers

## Deployment

- Zero-config deployment
- Automatic HTTPS
- Edge functions for middleware
- Image optimization

**Self-Hosted**
- Docker support
- Node.js 18+ required
- Environment variables for configuration

## Monitoring and Analytics

**Current Implementation:**
- Analytics for page views
- Console logging for errors

**Future Enhancements:**
- Error tracking (Sentry)
- Performance monitoring (Web Vitals)
- User analytics (Google Analytics)
- A/B testing framework
