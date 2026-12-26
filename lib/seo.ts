import type { Metadata } from "next";
import { siteUrl } from "./site";

export const DEFAULT_DESCRIPTION =
  "Sparkle Jewellery is a Rams Jewellery entity creating handcrafted and custom gold and diamond jewellery. Visit by appointment and order online.";

export function pageMetadata({
  title,
  description,
  path,
  image = "/images/studio/hero-poster.jpg",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${siteUrl()}${path}`;
  return {
    title: path === "/" ? { absolute: "Sparkle Jewellery | Handcrafted Gold & Diamond Jewellery" } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Sparkle Jewellery`,
      description,
      url,
      siteName: "Sparkle Jewellery",
      images: [{ url: image }],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Sparkle Jewellery`,
      description,
      images: [image],
    },
  };
}
