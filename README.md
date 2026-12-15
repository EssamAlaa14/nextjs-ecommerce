# ShopNext – Next.js E-commerce

A small e-commerce storefront built with **Next.js (App Router)**, **shadcn/ui** and the **[DummyJSON](https://dummyjson.com/docs/products) API**.

![Products page](docs/products.png)
![Search and category filter](docs/search.png)
![Product details page](docs/product-details.png)
![Cart page](docs/cart.png)

## Features

- **Products page** (`/products`): a grid of product cards with image, category, rating, price and discount, plus pagination.
- **Search & categories**: a search box and category chips. Filters live in the URL (`/products?q=phone&category=smartphones&page=2`) so results can be shared and bookmarked; search and category can be combined.
- **Product details** (`/products/[id]`): click any product to open its own page via **dynamic routing**. The page shows an image gallery, price, stock, shipping, warranty and return info, tags, reviews, and a quantity / add-to-cart control.
- **Cart** (`/cart`): add products from the details page, change quantities, remove items or clear the cart, and see subtotal, shipping (free over $100) and total. The cart is saved in `localStorage`, stays in sync across tabs, and its item count is shown in the header.
- Loading skeletons, a 404 page for unknown product ids, and per-product page titles (`generateMetadata`).
- The first page of products is prerendered at build time (`generateStaticParams`); other ids render on their first request.

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Cache Components) |
| UI | shadcn/ui (Card, Badge, Button, Skeleton, Separator) + Tailwind CSS v4 |
| Icons | lucide-react |
| Data | DummyJSON `/products`, `/products/:id`, `/products/search?q=`, `/products/category/:slug`, `/products/categories` |
| Cart state | `useSyncExternalStore` + `localStorage` (no extra library) |

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # root layout + header
│   ├── page.tsx                # redirects to /products
│   ├── not-found.tsx
│   ├── cart/page.tsx           # shopping cart
│   └── products/
│       ├── page.tsx            # products list + search/filters
│       └── [id]/
│           ├── page.tsx        # product details (dynamic route)
│           └── loading.tsx
├── components/
│   ├── ui/                     # shadcn components
│   ├── product-card.tsx
│   ├── product-gallery.tsx     # client: image switcher
│   ├── add-to-cart-button.tsx  # client: quantity + add to cart
│   ├── cart-link.tsx           # client: header cart icon + count
│   ├── cart-view.tsx           # client: cart items + order summary
│   ├── product-filters.tsx     # search box + category chips
│   ├── rating.tsx
│   └── site-header.tsx
└── lib/
    ├── api.ts                  # DummyJSON fetchers + types
    ├── cart-store.ts           # cart state (localStorage)
    ├── format.ts               # price helpers
    └── utils.ts
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Production build:

```bash
npm run build && npm start
```
