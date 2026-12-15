import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { CartLink } from "@/components/cart-link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/products" className="flex items-center gap-2 text-lg font-semibold">
          <ShoppingBag className="size-5" />
          ShopNext
        </Link>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link href="/products" className="hover:text-foreground">
            Products
          </Link>
          <CartLink />
        </nav>
      </div>
    </header>
  );
}
