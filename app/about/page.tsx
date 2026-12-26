import Link from "next/link";
import { ABOUT_FOOTER, Footer } from "@/components/Footer";
import { Photo } from "@/components/Photo";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Sparkle Jewellery is a Rams Jewellery entity with more than 17 years of legacy in handcrafted and custom-made gold and diamond jewellery.",
  path: "/about",
  image: "/images/edit/gold-detail.jpg",
});

export default function AboutPage() {
  return (
    <>
      <main>
        <section className="page-hero wrap">
          <p className="eyebrow">The house of Sparkle</p>
          <h1>Craft, custom, and a lasting shine.</h1>
          <p>
            Sparkle Jewellery is a Rams Jewellery entity with more than 17 years of legacy in handcrafted and custom-made
            gold and diamond jewellery.
          </p>
        </section>
        <section className="section wrap">
          <div className="story-grid">
            <Photo src="/images/edit/gold-detail.jpg" alt="Gold and diamond bangle from Sparkle" width={900} height={1125} sizes="(max-width: 980px) 100vw, 50vw" />
            <div>
              <h2>Made for the way you wear jewellery</h2>
              <p>
                The studio works across diamond polki, diamond necklaces, bangles, studs, antique gold, bridal collections,
                partywear diamonds, and gem stones.
              </p>
              <p>Orders can be placed online. Studio visits are by appointment, so each conversation can focus on the piece, the purity, and the finish.</p>
              <Link className="btn btn-dark" href="/contact">
                Plan a visit
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer {...ABOUT_FOOTER} />
    </>
  );
}
