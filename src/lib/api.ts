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

export type Category = {
  slug: string;
  name: string;
};

export const PAGE_SIZE = 12;

export type ProductQuery = {
  page?: number;
  q?: string;
  category?: string;
};

async function fetchJson<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`);
  if (!res.ok) throw new Error(`DummyJSON request failed: ${path} (${res.status})`);
  return res.json();
}

/**
 * Lists products with optional text search and category filter.
 * DummyJSON can't combine search with a category, so when a search term is
 * given we fetch every match and filter + paginate here.
 */
export async function getProducts({ page = 1, q = "", category = "" }: ProductQuery = {}): Promise<ProductsResponse> {
  "use cache";
  cacheLife("hours");

  const skip = (page - 1) * PAGE_SIZE;
  const term = q.trim();

  if (term) {
    const all = await fetchJson<ProductsResponse>(`/products/search?q=${encodeURIComponent(term)}&limit=0`);
    const matches = category ? all.products.filter((p) => p.category === category) : all.products;
    return {
      products: matches.slice(skip, skip + PAGE_SIZE),
      total: matches.length,
      skip,
      limit: PAGE_SIZE,
    };
  }

  const base = category ? `/products/category/${encodeURIComponent(category)}` : "/products";
  return fetchJson<ProductsResponse>(`${base}?limit=${PAGE_SIZE}&skip=${skip}`);
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("days");

  const categories = await fetchJson<(Category & { url: string })[]>("/products/categories");
  return categories.map(({ slug, name }) => ({ slug, name }));
}

export async function getProduct(id: string): Promise<Product | null> {
  "use cache";
  cacheLife("hours");

  const res = await fetch(`${BASE_URL}/products/${encodeURIComponent(id)}`);
  if (res.status === 404 || res.status === 400) return null;
  if (!res.ok) throw new Error(`Failed to fetch product ${id} (${res.status})`);
  return res.json();
}

export { finalPrice, formatPrice } from "@/lib/format";
