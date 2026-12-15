import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Rating } from "@/components/rating";
import { finalPrice, formatPrice, type Product } from "@/lib/api";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="group block h-full">
      <Card className="h-full overflow-hidden pt-0 transition-shadow group-hover:shadow-lg">
        <div className="relative aspect-square bg-muted">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-4 transition-transform duration-300 group-hover:scale-105"
          />
          {product.discountPercentage >= 1 && (
            <Badge variant="destructive" className="absolute top-3 left-3">
              -{Math.round(product.discountPercentage)}%
            </Badge>
          )}
        </div>
        <CardHeader className="gap-2">
          <Badge variant="secondary" className="w-fit capitalize">
            {product.category.replace(/-/g, " ")}
          </Badge>
          <CardTitle className="line-clamp-1 text-base">{product.title}</CardTitle>
          <Rating value={product.rating} />
        </CardHeader>
        <CardContent className="mt-auto" />
        <CardFooter className="items-baseline gap-2">
          <span className="text-lg font-bold">{formatPrice(finalPrice(product))}</span>
          {product.discountPercentage >= 1 && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}
