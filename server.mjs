import { createReadStream } from "node:fs";
import { createServer } from "node:http";
import { readFile, writeFile, mkdir, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const cachePath = join(root, "data", "rates-cache.json");
const port = Number(process.env.PORT) || 4173;
const refreshMs = 2 * 60 * 60 * 1000;

const mime = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
};

let memoryCache = null;
let refreshPromise = null;

function istDate(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

function decodeHtml(html) {
  return html
    .replace(/&#x20b9;/gi, "₹")
    .replace(/&nbsp;/gi, " ")
    .replace(/&percnt;/gi, "%")
    .replace(/&amp;/gi, "&")
    .replace(/&#8377;/g, "₹");
}

function toNumber(value) {
  if (value == null) return null;
  const match = String(value).replace(/,/g, "").match(/-?\d+(?:\.\d+)?/);
  if (!match) return null;
  const number = Number(match[0]);
  return Number.isFinite(number) ? number : null;
}

function toChange(value) {
  const match = String(value).match(/\(([+-]?\d[\d,]*)\)/);
  return match ? toNumber(match[1]) : null;
}

async function fetchHtml(url) {
  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
      Accept: "text/html,application/xhtml+xml",
    },
    signal: AbortSignal.timeout(18000),
  });
  if (!response.ok) {
    throw new Error(`Request failed for ${url}: ${response.status}`);
  }
  return decodeHtml(await response.text());
}

function htmlToText(html) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
}

function parseGold(html) {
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

  const history = [];
  const historyBlock = html.match(
    /Gold Rate in Chennai for Last 10 Days[\s\S]*?<table[\s\S]*?<\/table>/i,
  );
  if (historyBlock) {
    const rows = [...historyBlock[0].matchAll(/<tr[\s\S]*?<\/tr>/gi)];
    for (const row of rows) {
      const cells = [...row[0].matchAll(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi)].map((cell) =>
        cell[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim(),
      );
      const gold24 = toNumber(cells[1]);
      const gold22 = toNumber(cells[2]);
      if (cells.length >= 3 && /^[A-Za-z]{3}\s+\d/.test(cells[0] || "") && gold24 && gold22) {
        history.push({
          date: cells[0],
          gold24,
          gold22,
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

function parseSilver(html) {
  const text = htmlToText(html);
  const intro = text.match(
    /silver in Chennai today is\s*₹\s*([0-9,]+)\s*per gram and\s*₹\s*([0-9,]+)\s*per kilogram/i,
  );
  const gram = toNumber(intro?.[1]);
  const kg = toNumber(intro?.[2]);
  if (!gram || !kg) {
    throw new Error("Could not parse Chennai silver rates");
  }

  const history = [];
  const historyBlock = html.match(
    /Silver Rate in Chennai for Last 10 Days[\s\S]*?<table[\s\S]*?<\/table>/i,
  );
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

async function fetchIbja() {
  const response = await fetch("https://api.dharun.dev/v1/bullion", {
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw new Error(`IBJA request failed: ${response.status}`);
  const payload = await response.json();
  const rates = payload?.data?.rates ?? [];
  const find = (metal, purity) =>
    rates.find((rate) => rate.metal === metal && (!purity || rate.purity === purity));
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

async function buildRates() {
  const [goldHtml, silverHtml] = await Promise.all([
    fetchHtml("https://www.goodreturns.in/gold-rates/chennai.html"),
    fetchHtml("https://www.goodreturns.in/silver-rates/chennai.html"),
  ]);
  const gold = parseGold(goldHtml);
  const silver = parseSilver(silverHtml);

  let ibja = null;
  try {
    ibja = await fetchIbja();
  } catch (error) {
    console.warn("IBJA fallback unavailable:", error.message);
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

async function readDiskCache() {
  try {
    const raw = await readFile(cachePath, "utf8");
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

async function saveCache(rates) {
  await mkdir(join(root, "data"), { recursive: true });
  await writeFile(cachePath, JSON.stringify(rates, null, 2));
}

function isFresh(rates) {
  if (!rates?.updatedAt) return false;
  const age = Date.now() - new Date(rates.updatedAt).getTime();
  return rates.istDate === istDate() && age < refreshMs;
}

async function refreshRates(force = false) {
  if (refreshPromise) return refreshPromise;
  refreshPromise = (async () => {
    const cached = memoryCache || (await readDiskCache());
    if (!force && isFresh(cached)) {
      memoryCache = cached;
      return cached;
    }
    try {
      const rates = await buildRates();
      memoryCache = rates;
      await saveCache(rates);
      console.log(`Rates updated for ${rates.rateDate}: 22K ₹${rates.gold.k22}/g, silver ₹${rates.silver.gram}/g`);
      return rates;
    } catch (error) {
      console.error("Rate refresh failed:", error.message);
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

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const cleaned = normalize(decoded).replace(/^(\.\.[/\\])+/, "");
  const relative = cleaned === "/" ? "/index.html" : cleaned;
  return join(root, relative);
}

async function sendFile(req, res, filePath) {
  const type = mime[extname(filePath).toLowerCase()] || "application/octet-stream";
  const info = await stat(filePath);
  const range = req.headers.range;

  if (range && type.startsWith("video/")) {
    const match = /bytes=(\d*)-(\d*)/.exec(range);
    const start = match?.[1] ? Number(match[1]) : 0;
    const end = match?.[2] ? Number(match[2]) : info.size - 1;
    if (start >= info.size || end >= info.size || start > end) {
      res.writeHead(416, { "Content-Range": `bytes */${info.size}` });
      res.end();
      return;
    }
    res.writeHead(206, {
      "Content-Type": type,
      "Content-Length": end - start + 1,
      "Content-Range": `bytes ${start}-${end}/${info.size}`,
      "Accept-Ranges": "bytes",
      "Cache-Control": "no-cache",
    });
    createReadStream(filePath, { start, end }).pipe(res);
    return;
  }

  const data = await readFile(filePath);
  res.writeHead(200, {
    "Content-Type": type,
    "Content-Length": data.length,
    "Accept-Ranges": type.startsWith("video/") ? "bytes" : "none",
    "Cache-Control": "no-cache",
  });
  res.end(data);
}

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host}`);

    if (url.pathname === "/api/rates") {
      const rates = await refreshRates(url.searchParams.get("refresh") === "1");
      res.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store",
      });
      res.end(JSON.stringify(rates));
      return;
    }

    let filePath = safePath(url.pathname);
    if (!filePath.startsWith(root)) {
      res.writeHead(403).end("Forbidden");
      return;
    }

    try {
      const info = await stat(filePath);
      if (info.isDirectory()) filePath = join(filePath, "index.html");
      await sendFile(req, res, filePath);
    } catch {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Not found");
    }
  } catch (error) {
    res.writeHead(500, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({ error: error.message }));
  }
});

server.listen(port, async () => {
  console.log(`Sparkle Jewellery running at http://localhost:${port}`);
  try {
    await refreshRates(true);
  } catch (error) {
    console.error("Initial rate fetch failed:", error.message);
  }
});

setInterval(() => {
  refreshRates(true).catch((error) => console.error(error.message));
}, refreshMs);
