# ShopNext – Next.js E-commerce

A small e-commerce storefront built with **Next.js (App Router)**, **shadcn/ui** and the **[DummyJSON](https://dummyjson.com/docs/products) API**.

![Products page](docs/products.png)
![Product details page](docs/product-details.png)

## Features

- **Products page** (`/products`): a grid of product cards with image, category, rating, price and discount, plus pagination (`?page=2`).
- **Product details** (`/products/[id]`): click any product to open its own page via **dynamic routing**. The page shows an image gallery, price, stock, shipping, warranty and return info, tags, reviews, and a quantity / add-to-cart control.
- Loading skeletons, a 404 page for unknown product ids, and per-product page titles (`generateMetadata`).
- The first page of products is prerendered at build time (`generateStaticParams`); other ids render on their first request.

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Cache Components) |
| UI | shadcn/ui (Card, Badge, Button, Skeleton, Separator) + Tailwind CSS v4 |
| Icons | lucide-react |
| Data | DummyJSON `GET /products?limit&skip`, `GET /products/:id` |

## Project structure

```
src/
├── app/
│   ├── layout.tsx              # root layout + header
│   ├── page.tsx                # redirects to /products
│   ├── not-found.tsx
│   └── products/
│       ├── page.tsx            # products list
│       └── [id]/
│           ├── page.tsx        # product details (dynamic route)
│           └── loading.tsx
├── components/
│   ├── ui/                     # shadcn components
│   ├── product-card.tsx
│   ├── product-gallery.tsx     # client: image switcher
│   ├── add-to-cart-button.tsx  # client: quantity + button
│   ├── rating.tsx
│   └── site-header.tsx
└── lib/
    ├── api.ts                  # DummyJSON fetchers + types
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
