import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Photo } from "@/components/Photo";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Journal",
  description: "Short guides on rates, bridal jewellery, and custom making from Sparkle Jewellery.",
  path: "/blog",
  image: "/images/edit/gold-detail.jpg",
});

export default function BlogPage() {
  return (
    <>
      <main className="wrap">
        <section className="page-hero">
          <p className="eyebrow">Notes from the studio</p>
          <h1>Journal</h1>
          <p>Short guides on rates, bridal jewellery, and custom making.</p>
        </section>
        <section className="blog-grid">
          <article className="blog-card" id="rates">
            <Photo src="/images/edit/gold-detail.jpg" alt="Gold bangle" width={720} height={900} sizes="(max-width: 640px) 100vw, 33vw" />
            <div>
              <h3>How to read today’s gold rate</h3>
              <p>22K is the usual purity for gold jewellery. 18K is common when diamonds carry the design. The metal rate is only one part of the final bill.</p>
            </div>
          </article>
          <article className="blog-card" id="bridal">
            <Photo src="/images/edit/post-bangle-3.jpg" alt="Bridal bangles" width={720} height={900} sizes="(max-width: 640px) 100vw, 33vw" />
            <div>
              <h3>Choosing bridal jewellery</h3>
              <p>Start with the outfit, then the neckline, then the pieces that need to last beyond the wedding day. Antique gold and diamonds can sit together.</p>
            </div>
          </article>
          <article className="blog-card" id="custom">
            <Photo src="/images/edit/post-pendant.jpg" alt="Custom pendant" width={720} height={900} sizes="(max-width: 640px) 100vw, 33vw" />
            <div>
              <h3>Custom-made, start to finish</h3>
              <p>A custom piece begins with a reference. Sparkle can work from a sketch, an old jewel, or a photograph, then confirm weight and the day’s rate.</p>
            </div>
          </article>
        </section>
        <article className="blog-article">
          <h2>Why the rate changes every day</h2>
          <p>
            Gold and silver prices move with the market. This website checks Chennai rates through the day and refreshes them
            automatically, so the figure you see is the current published rate, not a number typed in once.
          </p>
          <p>Jewellery still needs making charges and GST on top of the metal value. Use the rates page for a metal estimate, then confirm the finished piece on WhatsApp.</p>
          <Link className="btn btn-dark" href="/rates">
            See today’s rates
          </Link>
        </article>
      </main>
      <Footer links={[]} />
    </>
  );
}
