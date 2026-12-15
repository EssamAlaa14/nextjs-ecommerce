"use client";

import { useSyncExternalStore } from "react";

export type CartItem = {
  id: number;
  title: string;
  price: number; // unit price after discount
  thumbnail: string;
  stock: number;
  quantity: number;
};

const STORAGE_KEY = "shopnext-cart";
const EMPTY: CartItem[] = [];

let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    items = Array.isArray(parsed) ? (parsed as CartItem[]) : EMPTY;
  } catch {
    items = EMPTY;
  }
}

function setItems(next: CartItem[]) {
  items = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // storage full or unavailable: keep the in-memory cart
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // keep several tabs in sync
  const onStorage = (e: StorageEvent) => {
    if (e.key !== STORAGE_KEY) return;
    loaded = false;
    load();
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return items;
}

function getServerSnapshot() {
  return EMPTY;
}

export const cart = {
  add(item: Omit<CartItem, "quantity">, quantity = 1) {
    load();
    const existing = items.find((i) => i.id === item.id);
    if (existing) {
      setItems(
        items.map((i) =>
          i.id === item.id ? { ...i, quantity: Math.min(i.stock, i.quantity + quantity) } : i
        )
      );
    } else {
      setItems([...items, { ...item, quantity: Math.min(item.stock, quantity) }]);
    }
  },
  setQuantity(id: number, quantity: number) {
    load();
    if (quantity <= 0) return cart.remove(id);
    setItems(items.map((i) => (i.id === id ? { ...i, quantity: Math.min(i.stock, quantity) } : i)));
  },
  remove(id: number) {
    load();
    setItems(items.filter((i) => i.id !== id));
  },
  clear() {
    setItems(EMPTY);
  },
};

export function useCart() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const count = current.reduce((n, i) => n + i.quantity, 0);
  const subtotal = current.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return { items: current, count, subtotal };
}
