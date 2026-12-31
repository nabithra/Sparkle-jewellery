"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ChatLauncher } from "./chat/ChatLauncher";
import { GuidePopup } from "./GuidePopup";
import { Header } from "./Header";
import { ShopChrome } from "./ShopChrome";
import { ShopProvider } from "./ShopProvider";
import { SiteEffects } from "./SiteEffects";
import { WhatsAppFloat } from "./WhatsAppFloat";

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const cinematic = pathname === "/";
  const page = pathname === "/" ? "home" : pathname.startsWith("/products/") ? "product" : pathname.replace("/", "");

  return (
    <ShopProvider>
      <div className={`site-root${cinematic ? " is-cinematic" : ""}`} data-page={page}>
        <SiteEffects />
        <Header />
        {children}
        <ShopChrome />
        <WhatsAppFloat />
        <ChatLauncher />
        <GuidePopup />
      </div>
    </ShopProvider>
  );
}
