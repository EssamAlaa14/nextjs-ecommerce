"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { formatPrice } from "@/lib/format";
import { cart, useCart } from "@/lib/cart-store";

const FREE_SHIPPING_FROM = 100;
const SHIPPING_FEE = 9.99;

export function CartView() {
  const { items, count, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl border border-dashed py-20 text-center">
        <ShoppingCart className="size-10 text-muted-foreground" />
        <div className="space-y-1">
          <p className="text-lg font-medium">Your cart is empty</p>
          <p className="text-sm text-muted-foreground">Browse the catalog and add something you like.</p>
        </div>
        <Link href="/products" className={buttonVariants()}>
          Continue shopping
        </Link>
      </div>
    );
  }

  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <ul className="divide-y rounded-xl border">
        {items.map((item) => (
          <li key={item.id} className="flex gap-4 p-4">
            <Link
              href={`/products/${item.id}`}
              className="relative size-24 shrink-0 overflow-hidden rounded-lg border bg-muted"
            >
              <Image src={item.thumbnail} alt={item.title} fill sizes="96px" className="object-contain p-2" />
            </Link>

            <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <Link href={`/products/${item.id}`} className="font-medium hover:underline">
                  {item.title}
                </Link>
                <p className="text-sm text-muted-foreground">{formatPrice(item.price)} each</p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-md border">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Decrease quantity of ${item.title}`}
                    onClick={() => cart.setQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus />
                  </Button>
                  <span className="w-8 text-center tabular-nums">{item.quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Increase quantity of ${item.title}`}
                    onClick={() => cart.setQuantity(item.id, item.quantity + 1)}
                    disabled={item.quantity >= item.stock}
                  >
                    <Plus />
                  </Button>
                </div>
                <span className="w-20 text-right font-semibold tabular-nums">
                  {formatPrice(item.price * item.quantity)}
                </span>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Remove ${item.title}`}
                  onClick={() => cart.remove(item.id)}
                >
                  <Trash2 className="text-muted-foreground" />
                </Button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <Card className="h-fit lg:sticky lg:top-24">
        <CardHeader>
          <CardTitle>Order summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">
              Subtotal ({count} item{count === 1 ? "" : "s"})
            </span>
            <span className="tabular-nums">{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Shipping</span>
            <span className="tabular-nums">{shipping === 0 ? "Free" : formatPrice(shipping)}</span>
          </div>
          {shipping > 0 && (
            <p className="text-xs text-muted-foreground">
              Add {formatPrice(FREE_SHIPPING_FROM - subtotal)} more for free shipping.
            </p>
          )}
          <Separator />
          <div className="flex justify-between text-base font-semibold">
            <span>Total</span>
            <span className="tabular-nums">{formatPrice(total)}</span>
          </div>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button size="lg" className="w-full" onClick={() => alert("Checkout is not part of this demo.")}>
            Checkout
          </Button>
          <Button variant="ghost" className="w-full" onClick={() => cart.clear()}>
            Clear cart
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
