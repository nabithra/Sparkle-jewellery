import "server-only";

import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { GoldHistory, IbjaRates, Rates, SilverHistory } from "./rates-types";

const cachePath = join(process.cwd(), "data", "rates-cache.json");
const refreshMs = 2 * 60 * 60 * 1000;

let memoryCache: Rates | null = null;
let refreshPromise: Promise<Rates> | null = null;

function istDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function decodeHtml(html: string) {
  return html
    .replace(/&#x20b9;/gi, "₹")
    .replace(/&nbsp;/gi, " ")
    .replace(/&percnt;/gi, "%")
    .replace(/&amp;/gi, "&")
    .replace(/&#8377;/g, "₹");
}

function toNumber(value: unknown) {
  if (value == null) return null;
  const match = String(value).replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const number = Number(match[0]);
  return Number.isFinite(number) ? number : null;
}

function toChange(value: unknown) {
  const match = String(value).match(/\(([+-]?\d[\d,]*)\)/);
  return match ? toNumber(match[1]) : null;
}

async function fetchHtml(url: string, force = false) {
  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
    signal: AbortSignal.timeout(18000),
    ...(force ? { cache: "no-store" as const } : { next: { revalidate: 1800 } }),
  });
  if (!response.ok) {
    throw new Error(`Request failed for ${url}: ${response.status}`);
  }
  return decodeHtml(await response.text());
}

function htmlToText(html: string) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
}

function parseGold(html: string) {
  const text = htmlToText(html);
  const prices = html.match(
    /currentMetalPrices\s*=\s*\{\s*'24':\s*(\d+)\s*,\s*'22':\s*(\d+)\s*,\s*'18':\s*(\d+)/,
  );
  const intro = text.match(
    /gold price in Chennai stands at\s*₹\s*([0-9,]+)\s*per gram for 24 karat gold.{0,80}?₹\s*([0-9,]+)\s*per gram for 22 karat gold.{0,80}?₹\s*([0-9,]+)\s*per gram for 18 karat gold/i,
  );
  const dateMatch =
    text.match(/Gold Price on ([0-9]{1,2} [A-Za-z]+ [0-9]{4})/) ||
    html.match(/Gold Price on ([0-9]{1,2} [A-Za-z]+ [0-9]{4})/);

  const gold24 = toNumber(prices?.[1] ?? intro?.[1]);
  const gold22 = toNumber(prices?.[2] ?? intro?.[2]);
  const gold18 = toNumber(prices?.[3] ?? intro?.[3]);
  if (!gold24 || !gold22 || !gold18) {
    throw new Error("Could not parse Chennai gold rates");
  }

  const history: GoldHistory[] = [];
  const historyBlock = html.match(/Gold Rate in Chennai for Last 10 Days[\s\S]*?<table[\s\S]*?<\/table>/i);
  if (historyBlock) {
    const rows = [...historyBlock[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)];
    for (const row of rows) {
      const cells = [...row[0].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((cell) =>
        cell[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
      );
      const dayGold24 = toNumber(cells[1]);
      const dayGold22 = toNumber(cells[2]);
      if (cells.length >= 3 && /^[A-Za-z]{3}\s+\d/.test(cells[0] || "") && dayGold24 && dayGold22) {
        history.push({
          date: cells[0],
          gold24: dayGold24,
          gold22: dayGold22,
          gold24Change: toChange(cells[1]),
          gold22Change: toChange(cells[2]),
        });
      }
    }
  }

  const today = history[0];
  const yesterday = history[1];

  return {
    dateLabel: dateMatch?.[1] ?? null,
    gold24,
    gold22,
    gold18,
    gold24Change: today?.gold24Change ?? (today && yesterday ? today.gold24 - yesterday.gold24 : null),
    gold22Change: today?.gold22Change ?? (today && yesterday ? today.gold22 - yesterday.gold22 : null),
    history,
  };
}

function parseSilver(html: string) {
  const text = htmlToText(html);
  const intro = text.match(
    /silver in Chennai today is\s*₹\s*([0-9,]+)\s*per gram and\s*₹\s*([0-9,]+)\s*per kilogram/i,
  );
  const gram = toNumber(intro?.[1]);
  const kg = toNumber(intro?.[2]);
  if (!gram || !kg) {
    throw new Error("Could not parse Chennai silver rates");
  }

  const history: SilverHistory[] = [];
  const historyBlock = html.match(/Silver Rate in Chennai for Last 10 Days[\s\S]*?<table[\s\S]*?<\/table>/i);
  if (historyBlock) {
    const rows = [...historyBlock[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)];
    for (const row of rows) {
      const cells = [...row[0].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((cell) =>
        cell[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
      );
      const silverKg = toNumber(cells[3]);
      if (cells.length >= 4 && /^[A-Za-z]{3}\s+\d/.test(cells[0] || "") && silverKg) {
        history.push({
          date: cells[0],
          silverKg,
          silverKgChange: toChange(cells[3]),
        });
      }
    }
  }

  const today = history[0];
  const yesterday = history[1];
  const dateMatch =
    text.match(/Silver Price on ([0-9]{1,2} [A-Za-z]+ [0-9]{4})/) ||
    html.match(/Silver Price on ([0-9]{1,2} [A-Za-z]+ [0-9]{4})/);

  return {
    dateLabel: dateMatch?.[1] ?? null,
    silverGram: gram,
    silverKg: kg,
    silverKgChange: today?.silverKgChange ?? (today && yesterday ? today.silverKg - yesterday.silverKg : null),
    history,
  };
}

async function fetchIbja(force = false): Promise<IbjaRates> {
  const response = await fetch("https://api.dharun.dev/v1/bullion", {
    signal: AbortSignal.timeout(12000),
    ...(force ? { cache: "no-store" as const } : { next: { revalidate: 1800 } }),
  });
  if (!response.ok) throw new Error(`IBJA request failed: ${response.status}`);
  const payload = await response.json();
  const rates = payload?.data?.rates ?? [];
  const find = (metal: string, purity?: string) =>
    rates.find((rate: { metal: string; purity?: string }) => rate.metal === metal && (!purity || rate.purity === purity));
  const gold24 = find("gold", "999");
  const gold22 = find("gold", "916");
  const gold18 = find("gold", "750");
  const silver = find("silver", "999");
  if (!gold22 || !silver) throw new Error("IBJA payload missing rates");
  return {
    date: payload.data.date,
    session: gold22.session,
    gold24: gold24?.perGram ?? null,
    gold22: gold22.perGram,
    gold18: gold18?.perGram ?? null,
    silverGram: silver.perGram,
    silverKg: silver.rupees,
    attribution: payload?.meta?.source?.attribution ?? "IBJA benchmark rates",
  };
}

async function buildRates(force = false): Promise<Rates> {
  const [goldHtml, silverHtml] = await Promise.all([
    fetchHtml("https://www.goodreturns.in/gold-rates/chennai.html", force),
    fetchHtml("https://www.goodreturns.in/silver-rates/chennai.html", force),
  ]);
  const gold = parseGold(goldHtml);
  const silver = parseSilver(silverHtml);

  let ibja: IbjaRates | null = null;
  try {
    ibja = await fetchIbja(force);
  } catch (error) {
    console.warn("IBJA fallback unavailable:", error instanceof Error ? error.message : error);
  }

  return {
    city: "Chennai",
    source: "GoodReturns Chennai retail rates",
    sourceUrl: "https://www.goodreturns.in/gold-rates/chennai.html",
    updatedAt: new Date().toISOString(),
    rateDate: gold.dateLabel || silver.dateLabel,
    istDate: istDate(),
    unitNote: "Indicative metal rates, exclusive of GST and making charges.",
    gold: {
      k24: gold.gold24,
      k22: gold.gold22,
      k18: gold.gold18,
      k24Change: gold.gold24Change,
      k22Change: gold.gold22Change,
      history: gold.history,
    },
    silver: {
      gram: silver.silverGram,
      kg: silver.silverKg,
      kgChange: silver.silverKgChange,
      history: silver.history,
    },
    ibja,
    stale: false,
  };
}

async function readDiskCache(): Promise<Rates | null> {
  try {
    const raw = await readFile(cachePath, "utf8");
    return JSON.parse(raw) as Rates;
  } catch {
    return null;
  }
}

async function saveCache(rates: Rates) {
  await mkdir(join(process.cwd(), "data"), { recursive: true });
  await writeFile(cachePath, JSON.stringify(rates, null, 2));
}

function isFresh(rates: Rates | null) {
  if (!rates?.updatedAt) return false;
  const age = Date.now() - new Date(rates.updatedAt).getTime();
  return rates.istDate === istDate() && age < refreshMs;
}

export async function getRates(force = false): Promise<Rates> {
  if (refreshPromise) return refreshPromise;
  refreshPromise = (async () => {
    const cached = memoryCache || (await readDiskCache());
    if (!force && isFresh(cached)) {
      memoryCache = cached;
      return cached as Rates;
    }
    try {
      const rates = await buildRates(force);
      memoryCache = rates;
      await saveCache(rates);
      console.log(`Rates updated for ${rates.rateDate}: 22K ₹${rates.gold.k22}/g, silver ₹${rates.silver.gram}/g`);
      return rates;
    } catch (error) {
      console.error("Rate refresh failed:", error instanceof Error ? error.message : error);
      if (cached) {
        memoryCache = { ...cached, stale: true, error: "Showing the last saved rates." };
        return memoryCache;
      }
      throw error;
    } finally {
      refreshPromise = null;
    }
  })();
  return refreshPromise;
}
