"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.querySelector(".site-root");
    const cinematic = pathname === "/";
    root?.classList.toggle("is-cinematic", cinematic);
    document.body.dataset.page = pathname === "/" ? "home" : pathname.replace("/", "") || "home";

    const syncHeader = () => {
      root?.classList.toggle("is-scrolled", window.scrollY > 28);
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });

    const reveals = [...document.querySelectorAll("[data-reveal]")];
    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            observer?.unobserve(entry.target);
          });
        },
        { threshold: 0.16 },
      );
      reveals.forEach((node) => observer?.observe(node));
    } else {
      reveals.forEach((node) => node.classList.add("is-in"));
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.querySelectorAll("video").forEach((video) => {
      if (reduceMotion) {
        video.pause();
        video.removeAttribute("autoplay");
      } else {
        video.play().catch(() => {});
      }
    });

    return () => {
      window.removeEventListener("scroll", syncHeader);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
