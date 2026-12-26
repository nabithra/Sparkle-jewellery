import type { Metadata } from "next";
import { siteUrl } from "./site";

export const DEFAULT_DESCRIPTION =
  "Sparkle Jewellery is a Rams Jewellery entity creating handcrafted and custom gold and diamond jewellery. Visit by appointment and order online.";

export const DEFAULT_SHARE_IMAGE = {
  url: "/brand/og-sparkle.jpg",
  width: 1200,
  height: 630,
  alt: "Sparkle Jewellery wordmark beside emerald and diamond bangles on green velvet",
};

export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${siteUrl()}${path}`;
  const shareImage = image ? { url: image } : DEFAULT_SHARE_IMAGE;
  return {
    title: path === "/" ? { absolute: "Sparkle Jewellery | Handcrafted Gold & Diamond Jewellery" } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Sparkle Jewellery`,
      description,
      url,
      siteName: "Sparkle Jewellery",
      images: [shareImage],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Sparkle Jewellery`,
      description,
      images: [shareImage],
    },
  };
}
