import Link from "next/link";
import { INSTAGRAM_URL, PHONE_DISPLAY, WHATSAPP_URL } from "@/lib/site";

type FooterProps = {
  note?: string;
  links?: { href: string; label: string; external?: boolean }[];
};

export function Footer({
  note = "Handcrafted gold and diamond jewellery.",
  links = [
    { href: "/collections", label: "Collections" },
    { href: "/blog", label: "Journal" },
    { href: INSTAGRAM_URL, label: "Instagram", external: true },
    { href: WHATSAPP_URL, label: "WhatsApp", external: true },
  ],
}: FooterProps) {
  return (
    <footer className="site-footer">
      <img src="/brand/wordmark-light.png" alt="Sparkle" />
      <p>{note}</p>
      {links.length ? (
        <div className="footer-links">
          {links.map((link) =>
            link.external ? (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ) : (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ),
          )}
        </div>
      ) : null}
    </footer>
  );
}

export const ABOUT_FOOTER = {
  note: "A Rams Jewellery entity.",
  links: [
    { href: INSTAGRAM_URL, label: "@sparklejewelleryofficial", external: true },
    { href: WHATSAPP_URL, label: PHONE_DISPLAY, external: true },
  ],
};
