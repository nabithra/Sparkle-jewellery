const urls = [
  "https://www.goodreturns.in/gold-rates/chennai.html",
  "https://www.goodreturns.in/silver-rates/chennai.html",
];

for (const url of urls) {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
      Accept: "text/html",
    },
  });
  const html = await res.text();
  console.log("---", url, res.status, html.length);
  for (const needle of ["12,698", "12698", "11,640", "₹160", "1,60,000", "24 December 2026", "price_tag", "gold_rate"]) {
    const idx = html.indexOf(needle);
    console.log(needle, idx);
    if (idx >= 0) {
      console.log(html.slice(Math.max(0, idx - 180), idx + 220).replace(/\s+/g, " "));
    }
  }
}
