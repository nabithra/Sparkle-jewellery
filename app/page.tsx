import Link from "next/link";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Photo } from "@/components/Photo";
import { ProductCard } from "@/components/ProductCard";
import { loadRates } from "@/lib/load-rates";
import { FAVOURITE_IDS, getProduct } from "@/lib/products";
import { pageMetadata } from "@/lib/seo";
import { INSTAGRAM_URL, PHONE_DISPLAY, siteUrl, WHATSAPP_URL } from "@/lib/site";

export const revalidate = 1800;

export const metadata = pageMetadata({
  title: "Handcrafted Gold & Diamond Jewellery",
  description:
    "Sparkle Jewellery is a Rams Jewellery entity creating handcrafted and custom gold and diamond jewellery. Visit by appointment and order online.",
  path: "/",
});

export default async function HomePage() {
  const rates = await loadRates();
  const favourites = FAVOURITE_IDS.map((id) => getProduct(id)).filter(Boolean);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "JewelryStore",
          name: "Sparkle Jewellery",
          url: siteUrl(),
          image: `${siteUrl()}/brand/wordmark-dark.png`,
          telephone: PHONE_DISPLAY,
          sameAs: [INSTAGRAM_URL, WHATSAPP_URL],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Chennai",
            addressCountry: "IN",
          },
        }}
      />
      <main>
        <section className="hero">
          <div className="hero-media">
            <video data-hero-video autoPlay muted loop playsInline poster="/images/studio/hero-poster.jpg">
              <source src="/video/hero-necklace.mp4" type="video/mp4" />
            </video>
            <Photo
              src="/images/studio/hero-poster.jpg"
              alt="Diamond necklace resting on deep green velvet"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="hero-copy">
            <p className="eyebrow">Sparkle Diamond Jewellery</p>
            <h1>A quiet brilliance</h1>
            <p>Handcrafted gold and diamond jewellery, made to be worn for years.</p>
            <div className="hero-actions">
              <Link className="btn btn-line" href="/collections">
                Discover the collection
              </Link>
            </div>
          </div>
          <a className="scroll-cue" href="#collections" aria-label="Scroll to collections">
            <span />
          </a>
        </section>

        <section className="section" id="collections">
          <div className="wrap">
            <div className="section-title" data-reveal>
              <p className="eyebrow">The house edit</p>
              <h2>Collections</h2>
              <p>Polki, diamonds, antique gold, and bridal pieces, made for the way they will be worn.</p>
            </div>
            <div className="orb-row" data-reveal>
              <Link className="orb" href="/collections#polki">
                <Photo src="/images/edit/gold-piece-green.jpg" alt="Emerald cut diamond ring" width={600} height={800} sizes="(max-width: 640px) 50vw, 33vw" />
                <span>Polki & Rings</span>
              </Link>
              <Link className="orb" href="/collections#necklace">
                <Photo src="/images/edit/necklace-story.jpg" alt="Diamond necklace" width={600} height={800} sizes="(max-width: 640px) 50vw, 33vw" />
                <span>Necklaces</span>
              </Link>
              <Link className="orb" href="/collections#bangle">
                <Photo src="/images/edit/gold-detail.jpg" alt="Diamond bangle" width={600} height={800} sizes="(max-width: 640px) 50vw, 33vw" />
                <span>Bangles</span>
              </Link>
              <Link className="orb" href="/collections#studs">
                <Photo src="/images/edit/post-necklace.jpg" alt="Heart drop necklace" width={600} height={800} sizes="(max-width: 640px) 50vw, 33vw" />
                <span>Studs & Sets</span>
              </Link>
              <Link className="orb" href="/collections#antique">
                <Photo src="/images/edit/post-pendant.jpg" alt="Antique gold pendant" width={600} height={800} sizes="(max-width: 640px) 50vw, 33vw" />
                <span>Antique Gold</span>
              </Link>
              <Link className="orb" href="/collections#bridal">
                <Photo src="/images/edit/post-bangle-3.jpg" alt="Ruby bridal bangles" width={600} height={800} sizes="(max-width: 640px) 50vw, 33vw" />
                <span>Bridal</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="section-title" data-reveal>
              <p className="eyebrow">Selected pieces</p>
              <h2>Favourites</h2>
            </div>
            <div className="carousel">
              {favourites.map((product) =>
                product ? <ProductCard key={product.id} product={product} rates={rates} variant="piece" /> : null,
              )}
            </div>
            <div className="hero-actions" style={{ marginTop: 36 }}>
              <Link className="btn btn-ghost" href="/collections">
                View all jewellery
              </Link>
            </div>
          </div>
        </section>

        <section className="film">
          <video autoPlay muted loop playsInline preload="none" poster="/images/edit/post-pendant.jpg">
            <source src="/video/film-pendant.mp4" type="video/mp4" />
          </video>
          <div className="film-copy" data-reveal>
            <p className="eyebrow">Antique gold</p>
            <h2>Craft that holds the light</h2>
            <p>
              From a single pendant to a full bridal set, each piece is finished for the way it will be worn. Custom work
              begins with a sketch, a family jewel, or a photograph.
            </p>
            <div className="hero-actions" style={{ justifyContent: "flex-start" }}>
              <Link className="btn btn-line" href="/collections#antique">
                Explore antique gold
              </Link>
            </div>
          </div>
        </section>

        <section className="campaign">
          <Photo
            src="/images/edit/campaign-bangles-emerald.png"
            alt="Emerald and diamond bangles on green velvet"
            fill
            sizes="100vw"
          />
          <div className="campaign-copy" data-reveal>
            <p className="eyebrow">Everyday ceremony</p>
            <h2>Diamonds for the hours that matter</h2>
            <div className="hero-actions" style={{ justifyContent: "flex-start" }}>
              <Link className="btn btn-line" href="/collections#bangle">
                See the bangles
              </Link>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap story-band">
            <Photo
              src="/images/edit/story-bridal-diamond.jpg"
              alt="Woman wearing diamond and emerald bridal jewellery with a red saree"
              width={900}
              height={1125}
              sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 980px) calc(50vw - 40px), (max-width: 1296px) calc(50vw - 52px), 596px"
            />
            <div className="story-copy" data-reveal>
              <p className="eyebrow">The house of Sparkle</p>
              <h2>Seventeen years of making, and still made to order.</h2>
              <p>
                Sparkle is a Rams Jewellery entity. The studio creates handcrafted and custom gold and diamond jewellery,
                with visits by appointment and orders confirmed online.
              </p>
              <Link className="btn btn-dark" href="/about">
                Read the story
              </Link>
            </div>
          </div>
        </section>

        <section className="service-row">
          <article>
            <h3>Handcrafted</h3>
            <p>Gold and diamond jewellery, finished in the studio.</p>
          </article>
          <article>
            <h3>Custom made</h3>
            <p>A sketch, an heirloom, or a photograph can begin a piece.</p>
          </article>
          <article>
            <h3>Made to order</h3>
            <p>Each piece is finished for the person who will wear it.</p>
          </article>
          <article>
            <h3>By appointment</h3>
            <p>A quieter visit, confirmed on WhatsApp.</p>
          </article>
        </section>
      </main>
      <Footer />
    </>
  );
}
