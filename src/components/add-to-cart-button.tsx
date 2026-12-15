"use client";

import { useState } from "react";
import { Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AddToCartButton({ stock }: { stock: number }) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const outOfStock = stock <= 0;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex items-center rounded-md border">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Decrease quantity"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          disabled={outOfStock || qty <= 1}
        >
          <Minus />
        </Button>
        <span className="w-10 text-center tabular-nums">{qty}</span>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Increase quantity"
          onClick={() => setQty((q) => Math.min(stock, q + 1))}
          disabled={outOfStock || qty >= stock}
        >
          <Plus />
        </Button>
      </div>
      <Button
        size="lg"
        disabled={outOfStock}
        onClick={() => {
          setAdded(true);
          setTimeout(() => setAdded(false), 1500);
        }}
      >
        {added ? <Check /> : <ShoppingCart />}
        {outOfStock ? "Out of stock" : added ? "Added!" : "Add to cart"}
      </Button>
    </div>
  );
}
