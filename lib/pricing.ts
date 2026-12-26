import type { Product } from "./products";
import type { Rates } from "./rates-types";

export function rupee(value: number | null | undefined) {
  if (value == null || Number.isNaN(Number(value))) return "—";
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

export function money(value: number | null | undefined) {
  if (value == null || Number.isNaN(Number(value))) return "—";
  return `₹ ${Number(value).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function round2(value: number) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

export function grams(value: number) {
  return `${Number(value).toFixed(3)} gms`;
}

export function sampleQuote(product: Product | null | undefined, rates: Rates | null | undefined) {
  if (!product || !rates?.gold) return null;
  const perGram = product.purity === 18 ? rates.gold.k18 : rates.gold.k22;
  if (!perGram) return null;
  const gold = round2(product.netWeight * perGram);
  const gemstone = round2(product.stonePrice);
  const making = round2(gold * product.makingRate);
  const gst = round2((gold + gemstone + making) * 0.03);
  const total = round2(gold + gemstone + making + gst);
  return { perGram, gold, gemstone, making, gst, total };
}

export function changeLabel(value: number | null | undefined) {
  if (value == null || Number.isNaN(Number(value))) return null;
  const number = Number(value);
  if (number === 0) return { text: "unchanged", className: "" };
  const sign = number > 0 ? "+" : "";
  return {
    text: `${sign}${number.toLocaleString("en-IN")}`,
    className: number > 0 ? "change-up" : "change-down",
  };
}
