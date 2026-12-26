"use client";

import { useEffect, useState } from "react";
import { PRODUCTS } from "@/lib/products";
import type { Rates } from "@/lib/rates-types";
import { ProductCard } from "./ProductCard";

const FILTERS = [
  { id: "all", label: "All" },
  { id: "polki", label: "Polki" },
  { id: "necklace", label: "Necklaces" },
  { id: "bangle", label: "Bangles" },
  { id: "studs", label: "Studs & Sets" },
  { id: "antique", label: "Antique Gold" },
  { id: "bridal", label: "Bridal" },
  { id: "party", label: "Partywear" },
] as const;

const ANCHORS = new Set(["antique", "necklace", "bangle", "bridal", "polki", "studs"]);
const FIRST_IN_CATEGORY = new Map<string, string>();
for (const product of PRODUCTS) {
  if (!FIRST_IN_CATEGORY.has(product.category)) FIRST_IN_CATEGORY.set(product.category, product.id);
}

export function CollectionGrid({ rates }: { rates: Rates | null }) {
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const applyHash = () => {
      const hash = location.hash.replace("#", "");
      if (hash && FILTERS.some((item) => item.id === hash)) setFilter(hash);
    };
    applyHash();
    window.addEventListener("hashchange", applyHash);
    return () => window.removeEventListener("hashchange", applyHash);
  }, []);

  return (
    <>
      <div className="filters">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            className={filter === item.id ? "active" : undefined}
            type="button"
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <section className="product-grid" style={{ paddingBottom: 88 }}>
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            rates={rates}
            hidden={filter !== "all" && product.category !== filter}
            categoryAnchor={ANCHORS.has(product.category) && FIRST_IN_CATEGORY.get(product.category) === product.id}
          />
        ))}
      </section>
    </>
  );
}
