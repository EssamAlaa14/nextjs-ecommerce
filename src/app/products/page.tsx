import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { ProductFilters, ProductFiltersSkeleton, productsHref } from "@/components/product-filters";
import { ProductGridSkeleton } from "@/components/product-grid-skeleton";
import { buttonVariants } from "@/components/ui/button";
import { getCategories, getProducts, PAGE_SIZE } from "@/lib/api";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Products" };

type Filters = { page: number; q: string; category: string };

export default function ProductsPage({ searchParams }: PageProps<"/products">) {
  const filters = searchParams.then(parseFilters);

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">All Products</h1>
        <p className="text-muted-foreground">Search the catalog or browse by category.</p>
      </div>

      <Suspense fallback={<ProductFiltersSkeleton />}>
        {filters.then(({ q, category }) => (
          <ProductFilters key={`${q}|${category}`} q={q} category={category} />
        ))}
      </Suspense>

      <Suspense fallback={<ProductGridSkeleton />}>
        {filters.then((f) => (
          <ProductList {...f} />
        ))}
      </Suspense>
    </div>
  );
}

function first(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

function parseFilters(params: Record<string, string | string[] | undefined>): Filters {
  const page = Number(first(params.page));
  return {
    page: Number.isInteger(page) && page > 0 ? page : 1,
    q: first(params.q).trim().slice(0, 100),
    category: first(params.category).trim(),
  };
}

async function ProductList({ page, q, category }: Filters) {
  const [{ products, total }, categories] = await Promise.all([
    getProducts({ page, q, category }),
    getCategories(),
  ]);
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const categoryName = categories.find((c) => c.slug === category)?.name ?? category;

  return (
    <div className="space-y-6">
      <p className="text-sm text-muted-foreground">
        {total} product{total === 1 ? "" : "s"}
        {q && (
          <>
            {" "}for <span className="font-medium text-foreground">“{q}”</span>
          </>
        )}
        {category && (
          <>
            {" "}in <span className="font-medium text-foreground">{categoryName}</span>
          </>
        )}
      </p>

      {products.length === 0 ? (
        <div className="rounded-xl border border-dashed py-16 text-center">
          <p className="font-medium">No products found</p>
          <p className="mt-1 text-sm text-muted-foreground">Try another search term or category.</p>
        </div>
      ) : (
        <div className="space-y-10">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {totalPages > 1 && <Pagination page={page} totalPages={totalPages} q={q} category={category} />}
        </div>
      )}
    </div>
  );
}

function Pagination({ page, totalPages, q, category }: Filters & { totalPages: number }) {
  const prevDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  return (
    <nav className="flex items-center justify-center gap-4" aria-label="Pagination">
      <Link
        href={productsHref({ q, category, page: page - 1 })}
        aria-disabled={prevDisabled}
        tabIndex={prevDisabled ? -1 : undefined}
        className={cn(buttonVariants({ variant: "outline" }), prevDisabled && "pointer-events-none opacity-50")}
      >
        <ChevronLeft /> Previous
      </Link>
      <span className="text-sm text-muted-foreground">
        Page {page} of {totalPages}
      </span>
      <Link
        href={productsHref({ q, category, page: page + 1 })}
        aria-disabled={nextDisabled}
        tabIndex={nextDisabled ? -1 : undefined}
        className={cn(buttonVariants({ variant: "outline" }), nextDisabled && "pointer-events-none opacity-50")}
      >
        Next <ChevronRight />
      </Link>
    </nav>
  );
}
