"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { productHref, searchProducts } from "@/lib/products";
import { bagProducts, sendBagOnWhatsApp, useShop } from "./ShopProvider";

export function ShopChrome() {
  const { bagIds, bagOpen, searchOpen, closeAll, removeFromBag } = useShop();
  const [query, setQuery] = useState("");
  const overlayOpen = bagOpen || searchOpen;
  const matches = searchProducts(query);
  const items = bagProducts(bagIds);

  useEffect(() => {
    if (!searchOpen) setQuery("");
  }, [searchOpen]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") closeAll();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeAll]);

  return (
    <>
      <div className={`overlay${overlayOpen ? " open" : ""}`} onClick={closeAll} />
      <div className={`search-box${searchOpen ? " open" : ""}`}>
        <div className="panel-head">
          <strong>Search jewellery</strong>
          <button type="button" onClick={closeAll}>
            Close
          </button>
        </div>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Necklace, bangle, bridal..."
          autoFocus={searchOpen}
        />
        <div className="search-results">
          {matches.length ? (
            matches.map((item) => (
              <Link key={item.id} href={productHref(item.id)} onClick={closeAll}>
                <img src={item.image} alt="" />
                <span>{item.name}</span>
                <span>View</span>
              </Link>
            ))
          ) : (
            <p className="empty">No pieces matched that search.</p>
          )}
        </div>
      </div>
      <aside className={`panel${bagOpen ? " open" : ""}`}>
        <div className="panel-head">
          <strong>Enquiry bag</strong>
          <button type="button" onClick={closeAll}>
            Close
          </button>
        </div>
        <div>
          {!items.length ? (
            <p className="empty">Your enquiry bag is empty. Add a piece and send it on WhatsApp.</p>
          ) : (
            items.map((item) => (
              <div className="bag-item" key={item.id}>
                <img src={item.image} alt="" />
                <div>
                  <strong>{item.name}</strong>
                  <div className="note">{item.blurb}</div>
                </div>
                <button type="button" onClick={() => removeFromBag(item.id)}>
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
        <div className="cta-row">
          <button className="btn btn-dark" type="button" onClick={() => sendBagOnWhatsApp(bagIds)}>
            Send on WhatsApp
          </button>
        </div>
      </aside>
    </>
  );
}
