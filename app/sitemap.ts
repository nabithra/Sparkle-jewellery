import type { MetadataRoute } from "next";
import { PRODUCTS, productHref } from "@/lib/products";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  const pages = ["", "/collections", "/about", "/personalization", "/blog", "/rates", "/contact"].map((path) => ({
    url: `${base}${path || "/"}`,
    changeFrequency: path === "/rates" ? ("hourly" as const) : ("weekly" as const),
    priority: path === "" ? 1 : 0.7,
  }));

  return [
    ...pages,
    ...PRODUCTS.map((product) => ({
      url: `${base}${productHref(product.id)}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
