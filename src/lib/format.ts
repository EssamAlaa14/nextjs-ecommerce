export function finalPrice(product: { price: number; discountPercentage: number }) {
  return product.price * (1 - product.discountPercentage / 100);
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}
