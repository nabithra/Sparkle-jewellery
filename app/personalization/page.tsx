import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Photo } from "@/components/Photo";
import { pageMetadata } from "@/lib/seo";
import { WHATSAPP_URL, whatsappHref } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Personalization",
  description:
    "Sparkle makes custom gold and diamond jewellery from a sketch, a family jewel, or a photograph. Visits are by appointment.",
  path: "/personalization",
  image: "/images/edit/post-pendant.jpg",
});

export default function PersonalizationPage() {
  return (
    <>
      <main className="wrap">
        <section className="page-hero">
          <p className="eyebrow">Made for the person who will wear it</p>
          <h1>Personalization</h1>
          <p>Sparkle makes handcrafted and custom gold and diamond jewellery. A piece can begin with a sketch, a family jewel, or a photograph.</p>
        </section>
        <section className="offer-grid">
          <article className="offer-card">
            <Photo src="/images/edit/post-pendant.jpg" alt="Custom pendant" width={720} height={900} sizes="(max-width: 640px) 100vw, 33vw" />
            <div>
              <h3>Share a reference</h3>
              <p>Send a sketch, an heirloom, or a photograph. The studio can work from that starting point and make the design to order.</p>
              <a className="btn btn-dark" href={whatsappHref("Hello Sparkle, I have a design to personalize.")}>
                Share a design
              </a>
            </div>
          </article>
          <article className="offer-card">
            <Photo src="/images/edit/gold-detail.jpg" alt="Gold bangle" width={720} height={900} sizes="(max-width: 640px) 100vw, 33vw" />
            <div>
              <h3>Confirm the piece</h3>
              <p>The conversation covers the piece, the purity, and the finish. The quote follows the day’s rate, with making charges confirmed separately.</p>
              <Link className="btn btn-dark" href="/contact">
                Plan a visit
              </Link>
            </div>
          </article>
          <article className="offer-card">
            <Photo src="/images/edit/post-bangle-3.jpg" alt="Bridal bangles" width={720} height={900} sizes="(max-width: 640px) 100vw, 33vw" />
            <div>
              <h3>Made to order</h3>
              <p>Each piece is finished for the way it will be worn, from a single pendant to a bridal set. Studio visits are by appointment.</p>
              <a className="btn btn-dark" href={whatsappHref("Hello Sparkle, I would like to discuss a personalized piece.")}>
                Enquire
              </a>
            </div>
          </article>
        </section>
      </main>
      <Footer
        note="Handcrafted and custom gold and diamond jewellery."
        links={[
          { href: "/contact", label: "Book an appointment" },
          { href: WHATSAPP_URL, label: "WhatsApp", external: true },
        ]}
      />
    </>
  );
}
