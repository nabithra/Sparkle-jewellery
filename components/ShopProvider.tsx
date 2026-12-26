"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct, searchProducts, type Product } from "@/lib/products";
import { BAG_KEY, whatsappHref } from "@/lib/site";

type ShopContextValue = {
  bagIds: string[];
  bagOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  openBag: () => void;
  openSearch: () => void;
  closeAll: () => void;
  setMenuOpen: (open: boolean) => void;
  addToBag: (id: string) => void;
  removeFromBag: (id: string) => void;
};

const ShopContext = createContext<ShopContextValue | null>(null);

function readBag(): string[] {
  try {
    const items = JSON.parse(localStorage.getItem(BAG_KEY) || "[]");
    if (!Array.isArray(items)) return [];
    return items
      .map((item) => (typeof item === "string" ? item : item?.id))
      .filter((id): id is string => Boolean(id && getProduct(id)));
  } catch {
    return [];
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [bagIds, setBagIds] = useState<string[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpenState] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setBagIds(readBag());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(BAG_KEY, JSON.stringify(bagIds.map((id) => ({ id }))));
  }, [bagIds, ready]);

  const setMenuOpen = useCallback((open: boolean) => {
    setMenuOpenState(open);
    document.body.classList.toggle("menu-open", open);
  }, []);

  const closeAll = useCallback(() => {
    setBagOpen(false);
    setSearchOpen(false);
  }, []);

  const openBag = useCallback(() => {
    setMenuOpen(false);
    setSearchOpen(false);
    setBagOpen(true);
  }, [setMenuOpen]);

  const openSearch = useCallback(() => {
    setMenuOpen(false);
    setBagOpen(false);
    setSearchOpen(true);
  }, [setMenuOpen]);

  const addToBag = useCallback(
    (id: string) => {
      if (!getProduct(id)) return;
      setBagIds((current) => (current.includes(id) ? current : [...current, id]));
      openBag();
    },
    [openBag],
  );

  const removeFromBag = useCallback((id: string) => {
    setBagIds((current) => current.filter((item) => item !== id));
  }, []);

  const value = useMemo(
    () => ({
      bagIds,
      bagOpen,
      searchOpen,
      menuOpen,
      openBag,
      openSearch,
      closeAll,
      setMenuOpen,
      addToBag,
      removeFromBag,
    }),
    [bagIds, bagOpen, searchOpen, menuOpen, openBag, openSearch, closeAll, setMenuOpen, addToBag, removeFromBag],
  );

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop() {
  const context = useContext(ShopContext);
  if (!context) throw new Error("useShop must be used within ShopProvider");
  return context;
}

export function bagProducts(ids: string[]): Product[] {
  return ids.map((id) => getProduct(id)).filter((item): item is Product => Boolean(item));
}

export function sendBagOnWhatsApp(ids: string[]) {
  const items = bagProducts(ids);
  const lines = items.length ? items.map((item) => `- ${item.name}`).join("\n") : "I would like to enquire about a design.";
  window.open(whatsappHref(`Hello Sparkle Jewellery,\nI would like a quote for:\n${lines}`), "_blank", "noopener");
}

export { searchProducts };
