const WHATSAPP = "919840499741";
const BAG_KEY = "sparkle-enquiry-bag";
const page = document.body.dataset.page;

const CATEGORIES = {
  antique: "Antique Gold",
  necklace: "Diamond Necklaces",
  bangle: "Bangles",
  bridal: "Bridal",
  polki: "Polki",
  party: "Partywear",
  studs: "Studs & Sets",
};

const PRODUCTS = [
  {
    id: "emerald-pendant",
    name: "Emerald Pearl Pendant",
    category: "antique",
    image: "public/images/edit/post-pendant.jpg",
    blurb: "Antique gold pendant with emerald and pearl drop",
    type: "Pendant",
    metal: "Antique gold",
    metalType: "Yellow Gold",
    stones: "Emerald and pearl",
    sku: "SP-EP-104",
    purity: 22,
    netWeight: 8.42,
    grossWeight: 9.18,
    stoneName: "EMERALD, PEARL",
    stoneCarat: 1.85,
    stonePrice: 12400,
    makingRate: 0.18,
    description: "An antique gold pendant finished with an emerald and a pearl drop. It is made for occasions when the jewellery should sit close and hold a quiet shine.",
  },
  {
    id: "heart-necklace",
    name: "Heart Drop Necklace",
    category: "necklace",
    image: "public/images/edit/post-necklace.jpg",
    blurb: "Fine diamond necklace for occasion wear",
    type: "Necklace",
    metal: "Gold with diamonds",
    metalType: "Yellow Gold",
    stones: "Diamonds",
    sku: "SP-HN-218",
    purity: 18,
    netWeight: 14.26,
    grossWeight: 15.04,
    stoneName: "DIAMOND",
    stoneCarat: 1.42,
    stonePrice: 86500,
    makingRate: 0.18,
    description: "A fine diamond necklace with a heart drop, made for occasion wear.",
  },
  {
    id: "diamond-necklace",
    name: "Radiant Drop Necklace",
    category: "necklace",
    image: "public/images/edit/necklace-story.jpg",
    blurb: "Classic diamond line with a drop pendant",
    type: "Necklace",
    metal: "Gold with diamonds",
    metalType: "Yellow Gold",
    stones: "Diamonds",
    sku: "SP-RN-226",
    purity: 18,
    netWeight: 18.54,
    grossWeight: 19.62,
    stoneName: "DIAMOND",
    stoneCarat: 2.18,
    stonePrice: 128000,
    makingRate: 0.18,
    description: "A classic diamond line with a drop pendant, shown on the studio bust. It is made for evenings when the neckline should stay clear and the diamonds carry the look.",
  },
  {
    id: "marquise-bangle",
    name: "Marquise Gold Bangle",
    category: "bangle",
    image: "public/images/edit/gold-detail.jpg",
    blurb: "Openable gold bangle with a diamond cluster",
    type: "Bangle",
    metal: "Gold",
    metalType: "Yellow Gold",
    stones: "Diamond cluster",
    sku: "SP-MB-312",
    purity: 22,
    netWeight: 16.78,
    grossWeight: 17.24,
    stoneName: "DIAMOND",
    stoneCarat: 0.64,
    stonePrice: 28600,
    makingRate: 0.16,
    description: "An openable gold bangle with a marquise diamond cluster.",
  },
  {
    id: "diamond-bangles",
    name: "Diamond Bangles",
    category: "bangle",
    image: "public/images/edit/post-bangle.jpg",
    blurb: "Pair of fine diamond bangles",
    type: "Bangles",
    metal: "Gold with diamonds",
    metalType: "Yellow Gold",
    stones: "Diamonds",
    sku: "SP-DB-308",
    purity: 18,
    netWeight: 22.46,
    grossWeight: 23.18,
    stoneName: "DIAMOND",
    stoneCarat: 1.76,
    stonePrice: 74200,
    makingRate: 0.18,
    description: "A pair of fine diamond bangles for everyday wear and occasion dressing.",
  },
  {
    id: "circle-bracelet",
    name: "Circle Link Bracelet",
    category: "bangle",
    image: "public/images/edit/post-bangle-2.jpg",
    blurb: "Gold bracelet with a diamond centre",
    type: "Bracelet",
    metal: "Gold",
    metalType: "Yellow Gold",
    stones: "Diamond centre",
    sku: "SP-CB-315",
    purity: 22,
    netWeight: 12.34,
    grossWeight: 12.78,
    stoneName: "DIAMOND",
    stoneCarat: 0.38,
    stonePrice: 16800,
    makingRate: 0.16,
    description: "A gold bracelet with a diamond centre.",
  },
  {
    id: "ruby-bangles",
    name: "Ruby Bridal Bangles",
    category: "bridal",
    image: "public/images/edit/post-bangle-3.jpg",
    blurb: "Gold bangles with ruby and diamond bands",
    type: "Bangles",
    metal: "Gold",
    metalType: "Yellow Gold",
    stones: "Ruby and diamond",
    sku: "SP-RB-421",
    purity: 22,
    netWeight: 26.48,
    grossWeight: 29.14,
    stoneName: "RUBY, DIAMOND",
    stoneCarat: 4.26,
    stonePrice: 38400,
    makingRate: 0.18,
    description: "Gold bridal bangles with ruby and diamond bands, made for the wedding day and the celebrations around it.",
  },
  {
    id: "emerald-ring",
    name: "Emerald Cut Ring",
    category: "polki",
    image: "public/images/edit/gold-piece-green.jpg",
    blurb: "Statement ring in polished gold",
    type: "Ring",
    metal: "Polished gold",
    metalType: "Yellow Gold",
    stones: "Emerald cut stone",
    sku: "SP-ER-507",
    purity: 22,
    netWeight: 6.28,
    grossWeight: 7.04,
    stoneName: "EMERALD CUT STONE",
    stoneCarat: 2.15,
    stonePrice: 24600,
    makingRate: 0.18,
    description: "A statement ring in polished gold with an emerald cut stone.",
  },
  {
    id: "floral-set",
    name: "Floral Diamond Set",
    category: "party",
    image: "public/images/edit/post-ring.jpg",
    blurb: "Bracelet and ring set with floral details",
    type: "Bracelet and ring set",
    metal: "Gold with diamonds",
    metalType: "Yellow Gold",
    stones: "Diamonds",
    sku: "SP-FS-612",
    purity: 18,
    netWeight: 11.76,
    grossWeight: 12.42,
    stoneName: "DIAMOND",
    stoneCarat: 1.28,
    stonePrice: 54800,
    makingRate: 0.18,
    description: "A bracelet and ring set with floral diamond details, made for partywear.",
  },
  {
    id: "polki-ring",
    name: "Polki Cocktail Ring",
    category: "polki",
    image: "public/images/edit/post-ring-3.jpg",
    blurb: "Diamond polki with a deep blue centre",
    type: "Ring",
    metal: "Gold",
    metalType: "Yellow Gold",
    stones: "Diamond polki with a deep blue centre",
    sku: "SP-PR-519",
    purity: 22,
    netWeight: 7.84,
    grossWeight: 8.56,
    stoneName: "POLKI DIAMOND, BLUE STONE",
    stoneCarat: 3.42,
    stonePrice: 41200,
    makingRate: 0.18,
    description: "A cocktail ring in diamond polki with a deep blue centre.",
  },
  {
    id: "temple-studs",
    name: "Heart Drop Set",
    category: "studs",
    image: "public/images/edit/post-necklace.jpg",
    blurb: "Occasion necklace for a softer evening look",
    type: "Necklace set",
    metal: "Gold with diamonds",
    metalType: "Yellow Gold",
    stones: "Diamonds",
    sku: "SP-HS-704",
    purity: 18,
    netWeight: 16.92,
    grossWeight: 17.68,
    stoneName: "DIAMOND",
    stoneCarat: 1.64,
    stonePrice: 79800,
    makingRate: 0.18,
    description: "An occasion necklace set for a softer evening look.",
  },
  {
    id: "bridal-edit",
    name: "Bridal Collection",
    category: "bridal",
    image: "public/images/edit/story-bridal-diamond.jpg",
    blurb: "Bridal pieces made for the wedding day",
    type: "Bridal edit",
    metal: "Gold and diamonds",
    metalType: "Yellow Gold",
    stones: "Diamond and ruby",
    sku: "SP-BR-801",
    purity: 22,
    netWeight: 42.5,
    grossWeight: 45.2,
    stoneName: "DIAMOND, RUBY",
    stoneCarat: 6.84,
    stonePrice: 96000,
    makingRate: 0.16,
    description: "Bridal pieces made for the wedding day. Share the occasion and the pieces you have in mind, and the studio will confirm the final set.",
  },
];

function rupee(value) {
  if (value == null || Number.isNaN(Number(value))) return "—";
  return `₹${Number(value).toLocaleString("en-IN")}`;
}

function money(value) {
  if (value == null || Number.isNaN(Number(value))) return "—";
  return `₹ ${Number(value).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function round2(value) {
  return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
}

function grams(value) {
  return `${Number(value).toFixed(3)} gms`;
}

function sampleQuote(product, rates = window.sparkleRates) {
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

function fillSamplePrices() {
  const rates = window.sparkleRates;
  if (!rates) return;

  document.querySelectorAll("[data-add]").forEach((button) => {
    const product = PRODUCTS.find((item) => item.id === button.dataset.add);
    const price = button.closest("article")?.querySelector(".price");
    const quote = sampleQuote(product, rates);
    if (price && quote) price.textContent = money(quote.total);
  });

  const root = document.querySelector("[data-product-root]");
  const product = PRODUCTS.find((item) => item.id === new URLSearchParams(location.search).get("id"));
  const quote = sampleQuote(product, rates);
  if (!root || !product || !quote) return;

  setText("[data-product-total]", money(quote.total));
  setText("[data-product-rate]", `${rupee(quote.perGram)}/g`);
  setText("[data-gold-rate-label]", `(${product.purity}Kt ${rupee(quote.perGram)}/g)`);
  setText("[data-price-gold]", money(quote.gold));
  setText("[data-price-gemstone]", money(quote.gemstone));
  setText("[data-price-making]", money(quote.making));
  setText("[data-price-gst]", money(quote.gst));
  setText("[data-price-total]", money(quote.total));
  setText(
    "[data-price-note]",
    `Sample gold value uses ${product.netWeight.toFixed(3)} g net weight × today’s ${product.purity}Kt rate of ${rupee(quote.perGram)}/g. Making is ${Math.round(product.makingRate * 100)}% of the gold value. GST is 3%.`,
  );
}

function changeText(value, suffix = "") {
  if (value == null || Number.isNaN(Number(value))) return "";
  const number = Number(value);
  if (number === 0) return `<span> unchanged</span>`;
  const cls = number > 0 ? "change-up" : "change-down";
  const sign = number > 0 ? "+" : "";
  return ` <span class="${cls}">${sign}${number.toLocaleString("en-IN")}${suffix}</span>`;
}

function setText(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.textContent = value;
  });
}

function setHtml(selector, value) {
  document.querySelectorAll(selector).forEach((node) => {
    node.innerHTML = value;
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function productHref(id) {
  return `product.html?id=${encodeURIComponent(id)}`;
}

function categoryLabel(category) {
  return CATEGORIES[category] || category;
}

async function loadRates() {
  const response = await fetch("/api/rates");
  if (!response.ok) throw new Error("Rates unavailable");
  return response.json();
}

function renderRates(rates) {
  const updated = rates.rateDate || "today";
  setText("[data-rate-date]", updated);
  setText("[data-rate-city]", rates.city || "Chennai");
  setHtml("[data-gold-22]", `${rupee(rates.gold?.k22)}/g${changeText(rates.gold?.k22Change)}`);
  setHtml("[data-gold-24]", `${rupee(rates.gold?.k24)}/g${changeText(rates.gold?.k24Change)}`);
  setText("[data-gold-18]", `${rupee(rates.gold?.k18)}/g`);
  setHtml("[data-silver-g]", `${rupee(rates.silver?.gram)}/g`);
  setHtml("[data-silver-kg]", `${rupee(rates.silver?.kg)}/kg${changeText(rates.silver?.kgChange)}`);
  setText("[data-rate-note]", rates.stale ? "Showing the last saved rates while today’s update is retried." : rates.unitNote);

  const ibja = document.querySelector("[data-ibja]");
  if (ibja && rates.ibja) {
    ibja.innerHTML = `
      <p>IBJA benchmark for ${rates.ibja.date}, ${rates.ibja.session} session: 22K ${rupee(rates.ibja.gold22)}/g, 24K ${rupee(rates.ibja.gold24)}/g, silver ${rupee(rates.ibja.silverKg)}/kg.</p>
      <p class="note">${rates.ibja.attribution}</p>
    `;
  }

  window.sparkleRates = rates;
  fillSamplePrices();
}

function getBag() {
  try {
    const items = JSON.parse(localStorage.getItem(BAG_KEY) || "[]");
    if (!Array.isArray(items)) return [];
    return items.map((item) => {
      const product = PRODUCTS.find((entry) => entry.id === item.id);
      return product ? { ...item, ...product } : item;
    });
  } catch {
    return [];
  }
}

function saveBag(items) {
  localStorage.setItem(BAG_KEY, JSON.stringify(items));
  renderBag();
}

function renderBag() {
  const items = getBag();
  setText("[data-bag-count]", String(items.length));
  const list = document.querySelector("[data-bag-list]");
  if (!list) return;
  if (!items.length) {
    list.innerHTML = `<p class="empty">Your enquiry bag is empty. Add a piece and send it on WhatsApp.</p>`;
    return;
  }
  list.innerHTML = items
    .map(
      (item) => `
      <div class="bag-item">
        <img src="${item.image}" alt="" />
        <div>
          <strong>${item.name}</strong>
          <div class="note">${item.blurb || ""}</div>
        </div>
        <button type="button" data-remove="${item.id}">Remove</button>
      </div>`,
    )
    .join("");
}

function addToBag(id) {
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) return;
  const items = getBag();
  if (!items.some((item) => item.id === id)) items.push(product);
  saveBag(items);
  openBag();
}

function setupChrome() {
  if (document.querySelector("[data-bag-panel]")) return;
  document.body.insertAdjacentHTML(
    "beforeend",
    `
    <div class="overlay" data-overlay></div>
    <div class="search-box" data-search-box>
      <div class="panel-head">
        <strong>Search jewellery</strong>
        <button type="button" data-close>Close</button>
      </div>
      <input type="search" data-search-input placeholder="Necklace, bangle, bridal..." />
      <div class="search-results" data-search-results></div>
    </div>
    <aside class="panel" data-bag-panel>
      <div class="panel-head">
        <strong>Enquiry bag</strong>
        <button type="button" data-close>Close</button>
      </div>
      <div data-bag-list></div>
      <div class="cta-row">
        <button class="btn btn-dark" type="button" data-send-bag>Send on WhatsApp</button>
      </div>
    </aside>
    `,
  );
}

function openOverlay() {
  document.querySelector("[data-overlay]")?.classList.add("open");
}
function closeAll() {
  document.querySelector("[data-overlay]")?.classList.remove("open");
  document.querySelector("[data-search-box]")?.classList.remove("open");
  document.querySelector("[data-bag-panel]")?.classList.remove("open");
}
function setMenuOpen(open) {
  const nav = document.querySelector(".nav-shell");
  const button = document.querySelector(".menu-btn");
  if (!nav) return;
  window.clearTimeout(setMenuOpen.timer);
  nav.classList.toggle("open", open);
  nav.classList.toggle("is-closing", !open && document.body.classList.contains("menu-open"));
  document.body.classList.toggle("menu-open", open);
  nav.setAttribute("aria-hidden", String(!open));
  button?.setAttribute("aria-expanded", String(open));
  button?.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  if (!open) {
    setMenuOpen.timer = window.setTimeout(() => nav.classList.remove("is-closing"), 560);
  }
}

function openSearch() {
  if (document.querySelector(".nav-shell")?.classList.contains("open")) setMenuOpen(false);
  openOverlay();
  document.querySelector("[data-search-box]")?.classList.add("open");
  document.querySelector("[data-search-input]")?.focus();
  renderSearch("");
}
function openBag() {
  if (document.querySelector(".nav-shell")?.classList.contains("open")) setMenuOpen(false);
  openOverlay();
  document.querySelector("[data-bag-panel]")?.classList.add("open");
  renderBag();
}

function renderSearch(query) {
  const box = document.querySelector("[data-search-results]");
  if (!box) return;
  const q = query.trim().toLowerCase();
  const matches = PRODUCTS.filter((item) => !q || `${item.name} ${item.blurb} ${item.category}`.toLowerCase().includes(q)).slice(0, 6);
  box.innerHTML = matches
    .map((item) => `<a href="${productHref(item.id)}"><img src="${escapeHtml(item.image)}" alt="" /><span>${escapeHtml(item.name)}</span><span>View</span></a>`)
    .join("") || `<p class="empty">No pieces matched that search.</p>`;
}

function setupMenu() {
  const button = document.querySelector(".menu-btn");
  const nav = document.querySelector(".nav-shell");
  if (!button || !nav) return;
  document.body.appendChild(nav);
  button.addEventListener("click", () => {
    setMenuOpen(!nav.classList.contains("open"));
  });
  nav.querySelector(".nav-backdrop")?.addEventListener("click", () => setMenuOpen(false));
  nav.querySelector("[data-close-menu]")?.addEventListener("click", () => setMenuOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) setMenuOpen(false);
  });
}

function setupCinematic() {
  const syncHeader = () => {
    document.body.classList.toggle("is-scrolled", window.scrollY > 28);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  const reveals = [...document.querySelectorAll("[data-reveal]")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16 },
    );
    reveals.forEach((node) => observer.observe(node));
  } else {
    reveals.forEach((node) => node.classList.add("is-in"));
  }

  const track = document.querySelector("[data-carousel]");
  const step = () => Math.max(260, Math.round((track?.clientWidth || 320) * 0.72));
  document.querySelector("[data-carousel-prev]")?.addEventListener("click", () => {
    track?.scrollBy({ left: -step(), behavior: "smooth" });
  });
  document.querySelector("[data-carousel-next]")?.addEventListener("click", () => {
    track?.scrollBy({ left: step(), behavior: "smooth" });
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.querySelectorAll("video").forEach((video) => {
    if (reduceMotion) {
      video.pause();
      video.removeAttribute("autoplay");
    } else {
      video.play().catch(() => {});
    }
  });
}

function setupFilters() {
  const buttons = [...document.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("[data-category]")];
  if (!buttons.length) return;

  const apply = (filter) => {
    buttons.forEach((item) => item.classList.toggle("active", item.dataset.filter === filter));
    cards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => apply(button.dataset.filter));
  });

  const applyHash = () => {
    const hash = location.hash.replace("#", "");
    if (hash && buttons.some((button) => button.dataset.filter === hash)) apply(hash);
  };
  applyHash();
  window.addEventListener("hashchange", applyHash);
}

function setupContact() {
  const form = document.querySelector("#contact-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const message = [
      "Hello Sparkle Jewellery,",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Interest: ${data.get("interest")}`,
      `${data.get("message")}`,
    ].join("\n");
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
}

function setupProductPage() {
  const root = document.querySelector("[data-product-root]");
  if (!root) return;

  const id = new URLSearchParams(location.search).get("id");
  const product = PRODUCTS.find((item) => item.id === id);
  if (!product) {
    document.title = "Piece not found | Sparkle Jewellery";
    root.innerHTML = `
      <section class="page-hero">
        <p class="eyebrow">The studio edit</p>
        <h1>Piece not found</h1>
        <p>That design is not in the current edit.</p>
        <div class="hero-actions"><a class="btn btn-dark" href="collections.html">Back to collections</a></div>
      </section>
    `;
    return;
  }

  const collection = categoryLabel(product.category);
  const related = PRODUCTS.filter((item) => item.id !== product.id && item.category === product.category)
    .concat(PRODUCTS.filter((item) => item.id !== product.id && item.category !== product.category))
    .slice(0, 3);

  document.title = `${product.name} | Sparkle Jewellery`;
  root.innerHTML = `
    <nav class="product-crumb" aria-label="Breadcrumb">
      <a href="index.html">Home</a>
      <span>/</span>
      <a href="collections.html">Collections</a>
      <span>/</span>
      <a href="collections.html#${escapeHtml(product.category)}">${escapeHtml(collection)}</a>
      <span>/</span>
      <span>${escapeHtml(product.name)}</span>
    </nav>

    <section class="product-layout">
      <div class="product-gallery">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" />
      </div>
      <div class="product-buy">
        <p class="eyebrow">${escapeHtml(collection)}</p>
        <h1>${escapeHtml(product.name)}</h1>
        <p class="product-price" data-product-total>Calculating sample price…</p>
        <p class="product-lead">${escapeHtml(product.blurb)}.</p>

        <dl class="product-options">
          <div>
            <dt>Sku</dt>
            <dd>${escapeHtml(product.sku)}</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>${escapeHtml(product.metalType)}</dd>
          </div>
          <div>
            <dt>Purity</dt>
            <dd>${escapeHtml(String(product.purity))}Kt</dd>
          </div>
          <div>
            <dt>Net Weight</dt>
            <dd>${grams(product.netWeight)}</dd>
          </div>
        </dl>

        <p class="product-rate-note">
          Sample price from today’s Chennai <b data-product-rate>rate</b>
          for ${escapeHtml(String(product.purity))}Kt gold, plus gemstone, making, and GST.
        </p>

        <div class="product-actions">
          <button class="btn btn-dark" type="button" data-add="${escapeHtml(product.id)}">Add to cart</button>
          <button class="btn btn-ghost" type="button" data-enquire="${escapeHtml(product.id)}">Enquire on WhatsApp</button>
        </div>

        <div class="product-services">
          <article>
            <strong>Handcrafted</strong>
            <p>Custom gold and diamond jewellery from the Sparkle studio.</p>
          </article>
          <article>
            <strong>Rate based</strong>
            <p>The gold line follows today’s Chennai rate.</p>
          </article>
          <article>
            <strong>WhatsApp</strong>
            <p>Send the piece and the studio will reply with the quote.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="product-copy product-copy-single">
      <div>
        <p class="eyebrow">Description</p>
        <h2>About this piece</h2>
        <p>${escapeHtml(product.description)}</p>
      </div>
    </section>

    <section class="product-quote">
      <div class="detail-panel is-open">
        <button class="detail-toggle" type="button" aria-expanded="true">
          <span>Product Details</span>
          <span class="detail-icon" aria-hidden="true">−</span>
        </button>
        <div class="detail-body">
          <div class="detail-row"><span>Sku</span><b>${escapeHtml(product.sku)}</b></div>
          <div class="detail-row"><span>Type</span><b>${escapeHtml(product.metalType)}</b></div>
          <div class="detail-row"><span>Purity</span><b>${escapeHtml(String(product.purity))}Kt</b></div>
          <div class="detail-row"><span>Net Weight</span><b>${grams(product.netWeight)}</b></div>
          <div class="detail-row"><span>Gross Weight</span><b>${grams(product.grossWeight)}</b></div>
        </div>
      </div>

      <div class="detail-panel is-open">
        <button class="detail-toggle" type="button" aria-expanded="true">
          <span>Gemstone / Precious / Colour stone Details</span>
          <span class="detail-icon" aria-hidden="true">−</span>
        </button>
        <div class="detail-body">
          <div class="detail-row"><span>Stone Name</span><b>${escapeHtml(product.stoneName)}</b></div>
          <div class="detail-row"><span>Weight(Ct)</span><b>${product.stoneCarat.toFixed(3)}</b></div>
        </div>
      </div>

      <div class="detail-panel is-open">
        <button class="detail-toggle" type="button" aria-expanded="true">
          <span>Price Breakup</span>
          <span class="detail-icon" aria-hidden="true">−</span>
        </button>
        <div class="detail-body">
          <div class="detail-row"><span>Gold <small data-gold-rate-label>(today’s rate)</small></span><b data-price-gold>Calculating…</b></div>
          <div class="detail-row"><span>Gemstone</span><b data-price-gemstone>Calculating…</b></div>
          <div class="detail-row"><span>Making Charges</span><b data-price-making>Calculating…</b></div>
          <div class="detail-row"><span>Gst</span><b data-price-gst>Calculating…</b></div>
          <div class="detail-row detail-total"><span>Grand Total</span><b data-price-total>Calculating…</b></div>
        </div>
      </div>
      <p class="note" data-price-note>Sample prices are calculated from today’s Chennai gold rate.</p>
    </section>

    <section class="product-related">
      <div class="section-title">
        <p class="eyebrow">Continue the edit</p>
        <h2>You may also like</h2>
      </div>
      <div class="product-grid">
        ${related
          .map(
            (item) => `
          <article class="product-card">
            <a class="product-link" href="${productHref(item.id)}">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
              <h3>${escapeHtml(item.name)}</h3>
              <p class="price">Calculating…</p>
            </a>
            <div class="card-actions">
              <button type="button" data-add="${escapeHtml(item.id)}">Add to cart</button>
              <a href="${productHref(item.id)}">View details</a>
            </div>
          </article>`,
          )
          .join("")}
      </div>
    </section>
  `;

  root.querySelector("[data-enquire]")?.addEventListener("click", () => {
    const message = `Hello Sparkle Jewellery,\nI would like a quote for ${product.name}.`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });

  root.querySelectorAll(".detail-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const panel = button.closest(".detail-panel");
      const open = panel.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(open));
      button.querySelector(".detail-icon").textContent = open ? "−" : "+";
    });
  });

  if (window.sparkleRates) renderRates(window.sparkleRates);
}

function setupShopUi() {
  setupChrome();
  renderBag();

  document.querySelectorAll("[data-open-search]").forEach((button) => button.addEventListener("click", openSearch));
  document.querySelectorAll("[data-open-bag]").forEach((button) => button.addEventListener("click", openBag));
  document.querySelector("[data-overlay]")?.addEventListener("click", closeAll);
  document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", closeAll));
  document.querySelector("[data-search-input]")?.addEventListener("input", (event) => renderSearch(event.target.value));
  document.querySelector("[data-bag-list]")?.addEventListener("click", (event) => {
    const id = event.target.dataset.remove;
    if (!id) return;
    saveBag(getBag().filter((item) => item.id !== id));
  });
  document.querySelector("[data-send-bag]")?.addEventListener("click", () => {
    const items = getBag();
    const lines = items.length
      ? items.map((item) => `- ${item.name}`).join("\n")
      : "I would like to enquire about a design.";
    const message = `Hello Sparkle Jewellery,\nI would like a quote for:\n${lines}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
  document.body.addEventListener("click", (event) => {
    const button = event.target.closest("[data-add]");
    if (button) addToBag(button.dataset.add);
  });
}

document.querySelectorAll(".nav a, .drop-menu a").forEach((link) => {
  if (link.dataset.page === page) link.classList.add("active");
});

setupMenu();
setupFilters();
setupContact();
setupShopUi();
setupProductPage();
setupCinematic();

loadRates()
  .then(renderRates)
  .catch(() => {
    setText("[data-rate-date]", "unavailable");
    setText("[data-rate-note]", "Today’s rates could not be loaded. Please try again shortly.");
  });

setInterval(() => {
  loadRates().then(renderRates).catch(() => {});
}, 15 * 60 * 1000);
