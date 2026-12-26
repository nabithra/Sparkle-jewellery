const res = await fetch("https://www.goodreturns.in/silver-rates/chennai.html", {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
    Accept: "text/html",
  },
});
const html = (await res.text())
  .replace(/&#x20b9;/gi, "₹")
  .replace(/&nbsp;/gi, " ");
const idx = html.toLowerCase().indexOf("silver in chennai");
console.log("idx", idx);
console.log(html.slice(Math.max(0, idx - 80), idx + 280).replace(/\s+/g, " "));
const idx2 = html.indexOf("per gram");
console.log("per gram", idx2);
console.log(html.slice(Math.max(0, idx2 - 180), idx2 + 180).replace(/\s+/g, " "));
const idx3 = html.indexOf("Silver /g");
console.log("Silver /g", idx3);
const idx4 = html.search(/currentMetalPrices|silverPrice|160/);
console.log("160", html.indexOf("160"));
console.log(html.slice(html.indexOf("160") - 120, html.indexOf("160") + 80).replace(/\s+/g, " "));
