import { cacheLife } from "next/cache";

const BASE_URL = "https://dummyjson.com";

export type Review = {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
  reviewerEmail: string;
};

export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand?: string;
  sku: string;
  weight: number;
  warrantyInformation: string;
  shippingInformation: string;
  availabilityStatus: string;
  reviews: Review[];
  returnPolicy: string;
  minimumOrderQuantity: number;
  thumbnail: string;
  images: string[];
};

export type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export const PAGE_SIZE = 12;

export async function getProducts(page = 1): Promise<ProductsResponse> {
  "use cache";
  cacheLife("hours");

  const skip = (page - 1) * PAGE_SIZE;
  const res = await fetch(`${BASE_URL}/products?limit=${PAGE_SIZE}&skip=${skip}`);
  if (!res.ok) throw new Error(`Failed to fetch products (${res.status})`);
  return res.json();
}

export async function getProduct(id: string): Promise<Product | null> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${BASE_URL}/products/${encodeURIComponent(id)}`);
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error(`Failed to fetch product ${id} (${res.status})`);
  return res.json();
}

export function finalPrice(product: Pick<Product, "price" | "discountPercentage">) {
  return product.price * (1 - product.discountPercentage / 100);
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}
