import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { ProductGridSkeleton } from "@/components/product-grid-skeleton";
import { buttonVariants } from "@/components/ui/button";
import { getProducts, PAGE_SIZE } from "@/lib/api";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage({ searchParams }: PageProps<"/products">) {
  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
        <p className="text-muted-foreground">Browse our catalog and pick something you like.</p>
      </div>
      <Suspense fallback={<ProductGridSkeleton />}>
        {searchParams.then(({ page }) => (
          <ProductList page={parsePage(page)} />
        ))}
      </Suspense>
    </div>
  );
}

function parsePage(value: string | string[] | undefined) {
  const n = Number(Array.isArray(value) ? value[0] : value);
  return Number.isInteger(n) && n > 0 ? n : 1;
}

async function ProductList({ page }: { page: number }) {
  const { products, total } = await getProducts(page);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  if (products.length === 0) {
    return <p className="py-16 text-center text-muted-foreground">No products on this page.</p>;
  }

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Pagination page={page} totalPages={totalPages} />
    </div>
  );
}

function Pagination({ page, totalPages }: { page: number; totalPages: number }) {
  const prevDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  return (
    <nav className="flex items-center justify-center gap-4" aria-label="Pagination">
      <Link
        href={`/products?page=${page - 1}`}
        aria-disabled={prevDisabled}
        className={cn(buttonVariants({ variant: "outline" }), prevDisabled && "pointer-events-none opacity-50")}
      >
        <ChevronLeft /> Previous
      </Link>
      <span className="text-sm text-muted-foreground">
        Page {page} of {totalPages}
      </span>
      <Link
        href={`/products?page=${page + 1}`}
        aria-disabled={nextDisabled}
        className={cn(buttonVariants({ variant: "outline" }), nextDisabled && "pointer-events-none opacity-50")}
      >
        Next <ChevronRight />
      </Link>
    </nav>
  );
}
