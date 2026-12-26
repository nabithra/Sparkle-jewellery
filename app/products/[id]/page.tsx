import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToBagButton } from "@/components/AddToBagButton";
import { DetailPanel } from "@/components/DetailPanels";
import { EnquireButton } from "@/components/EnquireButton";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { ProductCard } from "@/components/ProductCard";
import { loadRates } from "@/lib/load-rates";
import { grams, money, rupee, sampleQuote } from "@/lib/pricing";
import { categoryLabel, getProduct, PRODUCTS, productHref, relatedProducts } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import { siteUrl, WHATSAPP_URL } from "@/lib/site";

export const revalidate = 1800;

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Piece not found" };
  return pageMetadata({
    title: product.name,
    description: product.description,
    path: productHref(product.id),
    image: product.image,
  });
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const rates = await loadRates();
  const quote = sampleQuote(product, rates);
  const collection = categoryLabel(product.category);
  const related = relatedProducts(product);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.description,
            sku: product.sku,
            image: `${siteUrl()}${product.image}`,
            brand: { "@type": "Brand", name: "Sparkle Jewellery" },
            material: `${product.purity}Kt ${product.metalType}`,
            offers: {
              "@type": "Offer",
              priceCurrency: "INR",
              price: quote?.total ?? undefined,
              availability: "https://schema.org/PreOrder",
              url: `${siteUrl()}${productHref(product.id)}`,
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl() },
              { "@type": "ListItem", position: 2, name: "Collections", item: `${siteUrl()}/collections` },
              {
                "@type": "ListItem",
                position: 3,
                name: collection,
                item: `${siteUrl()}/collections#${product.category}`,
              },
              {
                "@type": "ListItem",
                position: 4,
                name: product.name,
                item: `${siteUrl()}${productHref(product.id)}`,
              },
            ],
          },
        ]}
      />
      <main className="wrap product-page">
        <nav className="product-crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/collections">Collections</Link>
          <span>/</span>
          <Link href={`/collections#${product.category}`}>{collection}</Link>
          <span>/</span>
          <span>{product.name}</span>
        </nav>

        <section className="product-layout">
          <div className="product-gallery">
            <Photo src={product.image} alt={product.name} width={1000} height={1250} priority sizes="(max-width: 980px) 100vw, 50vw" />
          </div>
          <div className="product-buy">
            <p className="eyebrow">{collection}</p>
            <h1>{product.name}</h1>
            <p className="product-price">{quote ? money(quote.total) : "Price on request"}</p>
            <p className="product-lead">{product.blurb}.</p>
            <dl className="product-options">
              <div>
                <dt>Sku</dt>
                <dd>{product.sku}</dd>
              </div>
              <div>
                <dt>Type</dt>
                <dd>{product.metalType}</dd>
              </div>
              <div>
                <dt>Purity</dt>
                <dd>{product.purity}Kt</dd>
              </div>
              <div>
                <dt>Net Weight</dt>
                <dd>{grams(product.netWeight)}</dd>
              </div>
            </dl>
            <p className="product-rate-note">
              Sample price from today’s Chennai <b>{quote ? `${rupee(quote.perGram)}/g` : "rate"}</b> for {product.purity}Kt
              gold, plus gemstone, making, and GST.
            </p>
            <div className="product-actions">
              <AddToBagButton id={product.id} className="btn btn-dark" />
              <EnquireButton productName={product.name} />
            </div>
            <div className="product-services">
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

        <section className="product-copy product-copy-single">
          <div>
            <p className="eyebrow">Description</p>
            <h2>About this piece</h2>
            <p>{product.description}</p>
          </div>
        </section>

        <section className="product-quote">
          <DetailPanel title="Product Details">
            <div className="detail-row">
              <span>Sku</span>
              <b>{product.sku}</b>
            </div>
            <div className="detail-row">
              <span>Type</span>
              <b>{product.metalType}</b>
            </div>
            <div className="detail-row">
              <span>Purity</span>
              <b>{product.purity}Kt</b>
            </div>
            <div className="detail-row">
              <span>Net Weight</span>
              <b>{grams(product.netWeight)}</b>
            </div>
            <div className="detail-row">
              <span>Gross Weight</span>
              <b>{grams(product.grossWeight)}</b>
            </div>
          </DetailPanel>
          <DetailPanel title="Gemstone / Precious / Colour stone Details">
            <div className="detail-row">
              <span>Stone Name</span>
              <b>{product.stoneName}</b>
            </div>
            <div className="detail-row">
              <span>Weight(Ct)</span>
              <b>{product.stoneCarat.toFixed(3)}</b>
            </div>
          </DetailPanel>
          <DetailPanel title="Price Breakup">
            <div className="detail-row">
              <span>
                Gold <small>{quote ? `(${product.purity}Kt ${rupee(quote.perGram)}/g)` : "(today’s rate)"}</small>
              </span>
              <b>{quote ? money(quote.gold) : "—"}</b>
            </div>
            <div className="detail-row">
              <span>Gemstone</span>
              <b>{quote ? money(quote.gemstone) : "—"}</b>
            </div>
            <div className="detail-row">
              <span>Making Charges</span>
              <b>{quote ? money(quote.making) : "—"}</b>
            </div>
            <div className="detail-row">
              <span>Gst</span>
              <b>{quote ? money(quote.gst) : "—"}</b>
            </div>
            <div className="detail-row detail-total">
              <span>Grand Total</span>
              <b>{quote ? money(quote.total) : "—"}</b>
            </div>
          </DetailPanel>
          <p className="note">
            {quote
              ? `Sample gold value uses ${product.netWeight.toFixed(3)} g net weight × today’s ${product.purity}Kt rate of ${rupee(quote.perGram)}/g. Making is ${Math.round(product.makingRate * 100)}% of the gold value. GST is 3%.`
              : "Sample prices are calculated from today’s Chennai gold rate."}
          </p>
        </section>

        <section className="product-related">
          <div className="section-title">
            <p className="eyebrow">Continue the edit</p>
            <h2>You may also like</h2>
          </div>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} rates={rates} />
            ))}
          </div>
        </section>
      </main>
      <Footer
        note="Ask for today’s making estimate on WhatsApp."
        links={[
          { href: "/collections", label: "Collections" },
          { href: "/rates", label: "Today’s rates" },
          { href: "/contact", label: "Book an appointment" },
          { href: WHATSAPP_URL, label: "WhatsApp", external: true },
        ]}
      />
    </>
  );
}
