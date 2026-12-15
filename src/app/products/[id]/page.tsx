import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { ProductGallery } from "@/components/product-gallery";
import { Rating } from "@/components/rating";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { finalPrice, formatPrice, getProduct, getProducts } from "@/lib/api";

// Prerender the first page of products at build time; any other id renders on first request.
export async function generateStaticParams() {
  const { products } = await getProducts();
  return products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: PageProps<"/products/[id]">): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return { title: "Product not found" };
  return { title: product.title, description: product.description };
}

export default async function ProductDetailsPage({ params }: PageProps<"/products/[id]">) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();

  const hasDiscount = product.discountPercentage >= 1;

  return (
    <div className="space-y-10">
      <Link href="/products" className={buttonVariants({ variant: "ghost" })}>
        <ArrowLeft /> Back to products
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <ProductGallery images={product.images.length ? product.images : [product.thumbnail]} title={product.title} />

        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="capitalize">
                {product.category.replace(/-/g, " ")}
              </Badge>
              {product.brand && <Badge variant="outline">{product.brand}</Badge>}
            </div>
            <h1 className="text-3xl font-bold tracking-tight">{product.title}</h1>
            <Rating value={product.rating} />
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-3xl font-bold">{formatPrice(finalPrice(product))}</span>
            {hasDiscount && (
              <>
                <span className="text-lg text-muted-foreground line-through">{formatPrice(product.price)}</span>
                <Badge variant="destructive">-{Math.round(product.discountPercentage)}%</Badge>
              </>
            )}
          </div>

          <p className="leading-relaxed text-muted-foreground">{product.description}</p>

          <p className="text-sm">
            <span className={product.stock > 0 ? "font-medium text-emerald-600" : "font-medium text-destructive"}>
              {product.availabilityStatus}
            </span>{" "}
            <span className="text-muted-foreground">· {product.stock} left in stock</span>
          </p>

          <AddToCartButton
            product={{
              id: product.id,
              title: product.title,
              price: Number(finalPrice(product).toFixed(2)),
              thumbnail: product.thumbnail,
              stock: product.stock,
            }}
          />

          <Separator />

          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <Truck className="size-4 text-muted-foreground" /> {product.shippingInformation}
            </li>
            <li className="flex items-center gap-3">
              <ShieldCheck className="size-4 text-muted-foreground" /> {product.warrantyInformation}
            </li>
            <li className="flex items-center gap-3">
              <RotateCcw className="size-4 text-muted-foreground" /> {product.returnPolicy}
            </li>
          </ul>

          {product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  #{tag}
                </Badge>
              ))}
            </div>
          )}

          <p className="text-xs text-muted-foreground">SKU: {product.sku}</p>
        </div>
      </div>

      {product.reviews.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Customer reviews</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {product.reviews.map((review, i) => (
              <Card key={i}>
                <CardHeader className="gap-2">
                  <CardTitle className="text-base">{review.reviewerName}</CardTitle>
                  <Rating value={review.rating} />
                </CardHeader>
                <CardContent className="space-y-2">
                  <p>{review.comment}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(review.date).toLocaleDateString("en-US", { dateStyle: "medium" })}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
