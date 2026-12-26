import Link from "next/link";
import { money, sampleQuote } from "@/lib/pricing";
import { categoryLabel, productHref, type Product } from "@/lib/products";
import type { Rates } from "@/lib/rates-types";
import { AddToBagButton } from "./AddToBagButton";
import { Photo } from "./Photo";

export function ProductCard({
  product,
  rates,
  variant = "card",
  categoryAnchor,
  hidden,
}: {
  product: Product;
  rates: Rates | null;
  variant?: "card" | "piece";
  categoryAnchor?: boolean;
  hidden?: boolean;
}) {
  const quote = sampleQuote(product, rates);
  const price = quote ? money(quote.total) : "Price on request";

  if (variant === "piece") {
    return (
      <article className="piece">
        <Link className="product-link" href={productHref(product.id)}>
          <Photo src={product.image} alt={product.name} width={480} height={480} sizes="(max-width: 640px) 50vw, 16vw" />
          <h3>{product.name}</h3>
          <p className="price">{price}</p>
        </Link>
        <div className="card-actions">
          <AddToBagButton id={product.id} />
        </div>
      </article>
    );
  }

  return (
    <article
      className="product-card"
      data-category={product.category}
      id={categoryAnchor ? product.category : undefined}
      hidden={hidden}
    >
      <Link className="product-link" href={productHref(product.id)}>
        <Photo src={product.image} alt={product.name} width={720} height={960} sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw" />
        <h3>{product.name}</h3>
        <p className="price">{price}</p>
      </Link>
      <div className="card-actions">
        <AddToBagButton id={product.id} />
        <Link href={productHref(product.id)}>View details</Link>
      </div>
      <span hidden>{categoryLabel(product.category)}</span>
    </article>
  );
}
