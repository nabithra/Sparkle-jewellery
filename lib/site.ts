export const WHATSAPP = "919840499741";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP}`;
export const INSTAGRAM_URL = "https://www.instagram.com/sparklejewelleryofficial/";
export const BAG_KEY = "sparkle-enquiry-bag";
export const PHONE_DISPLAY = "+91 98404 99741";

export const NAV_LINKS = [
  { href: "/", label: "Home", page: "home" },
  { href: "/collections", label: "Collections", page: "collections" },
  { href: "/about", label: "About", page: "about" },
  { href: "/personalization", label: "Personalization", page: "personalization" },
  { href: "/blog", label: "Journal", page: "blog" },
  { href: "/rates", label: "Rates", page: "rates" },
  { href: "/contact", label: "Contact", page: "contact" },
] as const;

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:4173";
}

export function whatsappHref(message?: string) {
  if (!message) return WHATSAPP_URL;
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
