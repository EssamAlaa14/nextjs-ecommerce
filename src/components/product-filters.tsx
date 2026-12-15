import Form from "next/form";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getCategories } from "@/lib/api";
import { cn } from "@/lib/utils";

export function productsHref({ q, category, page }: { q?: string; category?: string; page?: number }) {
  const params = new URLSearchParams();
  if (q) params.set("q", q);
  if (category) params.set("category", category);
  if (page && page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `/products?${query}` : "/products";
}

export async function ProductFilters({ q, category }: { q: string; category: string }) {
  const categories = await getCategories();

  return (
    <div className="space-y-4">
      <Form action="/products" className="flex gap-2" role="search">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            key={q}
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Search products…"
            aria-label="Search products"
            className="h-10 pl-9"
          />
        </div>
        {category && <input type="hidden" name="category" value={category} />}
        <Button type="submit" size="lg" className="h-10 px-4">
          Search
        </Button>
      </Form>

      <div className="flex flex-wrap gap-2" aria-label="Categories">
        <CategoryChip href={productsHref({ q })} active={!category}>
          All
        </CategoryChip>
        {categories.map((c) => (
          <CategoryChip key={c.slug} href={productsHref({ q, category: c.slug })} active={category === c.slug}>
            {c.name}
          </CategoryChip>
        ))}
      </div>

      {(q || category) && (
        <Link
          href="/products"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <X className="size-4" /> Clear filters
        </Link>
      )}
    </div>
  );
}

function CategoryChip({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "rounded-full border px-3 py-1 text-sm transition-colors",
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground"
      )}
    >
      {children}
    </Link>
  );
}

export function ProductFiltersSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-10 w-full animate-pulse rounded-lg bg-muted" />
      <div className="flex flex-wrap gap-2">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className="h-7 w-24 animate-pulse rounded-full bg-muted" />
        ))}
      </div>
    </div>
  );
}
