import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Not found</h1>
      <p className="text-muted-foreground">The page or product you are looking for does not exist.</p>
      <Link href="/products" className={buttonVariants()}>
        Back to products
      </Link>
    </div>
  );
}
