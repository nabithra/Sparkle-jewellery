"use client";

import { trackMetaEvent } from "@/lib/meta-pixel";
import { whatsappHref } from "@/lib/site";

const WHATSAPP_MESSAGE = "Hi, I'd like to know more about your diamonds.";

export function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappHref(WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackMetaEvent("Contact", { source: "whatsapp_float" })}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6.2 18.2 4 21V7.6A3.6 3.6 0 0 1 7.6 4h8.8A3.6 3.6 0 0 1 20 7.6v6.2A3.6 3.6 0 0 1 16.4 17.4H8.4L6.2 18.2Z" />
        <path d="M8.2 9.2h7.6" />
        <path d="M8.2 12.6h4.8" />
      </svg>
      <span>Enquire on WhatsApp</span>
    </a>
  );
}
