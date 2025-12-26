# Next Shopping - Modern E-Commerce Platform

A full-featured e-commerce application built with Next.js 16, TypeScript, Tailwind CSS, and modern best practices.

## Features

- **100 Products Across 10 Categories**: Electronics, Fashion, Home & Garden, Sports, Books, Toys, Beauty, Automotive, Food & Beverage, and Health
- **Advanced Product Filtering**: Sort by price, rating, and date with category filters
- **Product Search**: Real-time search across product names, brands, and descriptions
- **Shopping Cart**: Full cart management with quantity controls and persistent storage
- **Favorites System**: Save favorite products with Zustand state management
- **Internationalization (i18n)**: Support for English and Turkish languages with URL-based routing
- **Theme Support**: Light, dark, automatic (time-based), and system theme modes
- **Responsive Design**: Mobile-first approach with optimized layouts for all screen sizes
- **SEO Optimized**: Dynamic metadata, Open Graph tags, JSON-LD structured data, sitemap, and robots.txt
- **Smooth Animations**: Framer Motion animations for enhanced user experience
- **Performance**: Image optimization with next/image, code splitting, and lazy loading

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand with persistence
- **Animations**: Framer Motion
- **UI Components**: shadcn/ui
- **Testing**: Jest + React Testing Library
- **Code Quality**: ESLint + Prettier

## Project Structure

```
├── app/
│   ├── [locale]/                 # Internationalized routes
│   │   ├── page.tsx              # Home page
│   │   ├── products/             # Product pages
│   │   │   ├── page.tsx          # Product listing
│   │   │   └── [slug]/           # Product detail
│   │   ├── cart/                 # Shopping cart
│   │   └── favorites/            # Favorites page
│   ├── globals.css               # Global styles and theme
│   ├── layout.tsx                # Root layout
│   ├── not-found.tsx             # 404 page
│   └── error.tsx                 # Error page
├── components/
│   ├── ui/                       # shadcn/ui components
│   ├── header.tsx                # Navigation header
│   ├── product-card.tsx          # Product card component
│   ├── product-detail-client.tsx # Product detail page
│   ├── product-filters.tsx       # Filter controls
│   ├── search-bar.tsx            # Search component
│   ├── theme-toggle.tsx          # Theme switcher
│   └── language-toggle.tsx       # Language switcher
├── lib/
│   ├── types.ts                  # TypeScript types
│   ├── utils.ts                  # Utility functions
│   ├── data/                     # Mock data
│   │   ├── products.ts           # 100 products
│   │   └── categories.ts         # 10 categories
│   ├── store/
│   │   └── use-store.ts          # Zustand store
│   └── i18n/
│       └── translations.ts       # Translation strings
├── __tests__/                    # Test files
├── public/
│   ├── sitemap.xml               # SEO sitemap
│   └── robots.txt                # Robots file
└── proxy.ts                      # Middleware for i18n
```

## Architecture & Best Practices

### Rendering Strategy

- **Server Components (RSC)**: Used for pages and data-fetching components
- **Client Components**: Used for interactive components (cart, favorites, search)
- **Static Generation (SSG)**: Product detail pages are pre-rendered at build time

### Data Fetching

- Server-side data fetching with async/await in Server Components
- Client-side state management with Zustand
- SWR pattern for cart and favorites synchronization

### State Management

- **Zustand Store**: Global state for cart, favorites, theme, and search
- **Normalized State**: Products stored by ID for efficient updates
- **Persistent Storage**: Cart and favorites persisted to localStorage
- **Computed Values**: Memoized selectors for cart totals and counts

### Performance Optimizations

- **next/image**: Automatic image optimization with lazy loading
- **Code Splitting**: Route-based and component-based splitting
- **Lazy Loading**: Components loaded on-demand
- **Memoization**: useMemo for expensive computations
- **Debouncing**: Search input debounced for 300ms

### SEO & Accessibility

- **Dynamic Metadata**: Page-specific titles, descriptions, and Open Graph tags
- **JSON-LD Structured Data**: Schema.org markup for products and website
- **Semantic HTML**: Proper heading hierarchy and landmark elements
- **ARIA Attributes**: Screen reader support with labels and roles
- **Keyboard Navigation**: Full keyboard accessibility
- **Alt Text**: All images have descriptive alt text

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report

## Testing

The project includes comprehensive tests for:

- **State Management**: Cart and favorites functionality
- **Components**: Product card, filters, and search
- **Business Logic**: Product filtering and sorting

Run tests with:

```bash
npm run test
```

Generate coverage report:

```bash
npm run test:coverage
```

## Internationalization

The application supports two languages:

- **English** (`/en`) - Default locale
- **Turkish** (`/tr`)

Language is determined by URL path and can be switched using the language toggle in the header.

## Theme System

Four theme modes are supported:

- **Light**: Light color scheme
- **Dark**: Dark color scheme  
- **Auto**: Changes based on time of day
- **System**: Follows system preference

Theme preference is persisted to localStorage.

## Environment Variables

No environment variables are required for the mock data version. For production with a real API:

```env
NEXT_PUBLIC_API_URL=your_api_url
```

## Deployment

1. Push code to GitHub
2. Deploy with zero configuration

For other platforms, build the project:

```bash
npm run build
```

Then start the production server:

```bash
npm run start
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- User authentication and accounts
- Real backend API integration
- Order history and tracking
- Product reviews and ratings
- Payment integration (Stripe)
- Advanced filtering (price range, brands)
- Product recommendations
- Wishlist sharing
- Email notifications

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [shadcn/ui](https://ui.shadcn.com/) - UI component library
- [Zustand](https://github.com/pmndrs/zustand) - State management
- [Framer Motion](https://www.framer.com/motion/) - Animation library
```

```json file="" isHidden
