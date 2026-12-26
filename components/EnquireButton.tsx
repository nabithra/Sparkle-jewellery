"use client";

import { whatsappHref } from "@/lib/site";

export function EnquireButton({ productName }: { productName: string }) {
  return (
    <button
      className="btn btn-ghost"
      type="button"
      onClick={() => {
        window.open(
          whatsappHref(`Hello Sparkle Jewellery,\nI would like a quote for ${productName}.`),
          "_blank",
          "noopener",
        );
      }}
    >
      Enquire on WhatsApp
    </button>
  );
}
