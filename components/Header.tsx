"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { NAV_LINKS } from "@/lib/site";
import { useShop } from "./ShopProvider";

export function Header() {
  const pathname = usePathname();
  const { bagIds, menuOpen, setMenuOpen, openSearch, openBag } = useShop();

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape" && menuOpen) setMenuOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen, setMenuOpen]);

  const page =
    pathname === "/"
      ? "home"
      : pathname.startsWith("/products/")
        ? "collections"
        : pathname.replace("/", "");

  return (
    <header className="site-header">
      <div className="header-row">
        <div className="header-start">
          <button
            className="menu-btn"
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <span>Menu</span>
          </button>
          <span className="header-rule" aria-hidden="true" />
          <button className="search-btn" type="button" onClick={openSearch} aria-label="Search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4 4" />
            </svg>
            <span>Search</span>
          </button>
        </div>
        <nav className={`nav-shell${menuOpen ? " open" : ""}`} aria-label="Primary" aria-hidden={!menuOpen}>
          <button className="nav-backdrop" type="button" tabIndex={-1} aria-label="Close menu" onClick={() => setMenuOpen(false)} />
          <div className="nav-drawer">
            <button className="nav-close" type="button" onClick={() => setMenuOpen(false)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
              <span>Close</span>
            </button>
            <div className="nav">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={page === link.page ? "active" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </nav>
        <Link className="brand" href="/">
          <img className="brand-light" src="/brand/wordmark-light.png" alt="" />
          <img className="brand-dark" src="/brand/wordmark-dark.png" alt="Sparkle Jewellery" />
        </Link>
        <div className="header-actions">
          <Link className="icon-btn" href="/contact" aria-label="Appointments">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="12" cy="8" r="3.2" />
              <path d="M5.5 19c1.4-3 4-4.5 6.5-4.5S17.1 16 18.5 19" />
            </svg>
          </Link>
          <button className="icon-btn" type="button" onClick={openBag} aria-label="Enquiry bag">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 8h12l-1 12H7L6 8z" />
              <path d="M9 8V7a3 3 0 0 1 6 0v1" />
            </svg>
            <span className="bag-count">{bagIds.length}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
