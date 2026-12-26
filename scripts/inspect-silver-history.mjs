const res = await fetch("https://www.goodreturns.in/silver-rates/chennai.html", {
  headers: {
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
  },
});
const html = await res.text();
const idx = html.indexOf("Last 10 Days");
console.log("idx", idx);
console.log(html.slice(idx, idx + 1600));
