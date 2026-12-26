import { CollectionGrid } from "@/components/CollectionGrid";
import { Footer } from "@/components/Footer";
import { loadRates } from "@/lib/load-rates";
import { pageMetadata } from "@/lib/seo";
import { WHATSAPP_URL } from "@/lib/site";

export const revalidate = 1800;

export const metadata = pageMetadata({
  title: "Collections",
  description:
    "Diamond polki, necklaces, bangles, studs, antique gold, bridal, and partywear from Sparkle Jewellery. Every quote follows the day’s gold and silver rate.",
  path: "/collections",
  image: "/images/edit/post-pendant.jpg",
});

export default async function CollectionsPage() {
  const rates = await loadRates();
  return (
    <>
      <main className="wrap">
        <section className="page-hero">
          <p className="eyebrow">The studio edit</p>
          <h1>Collections</h1>
          <p>
            Diamond polki, necklaces, bangles, studs, antique gold, bridal, and partywear. Every quote follows the day’s
            gold and silver rate.
          </p>
        </section>
        <CollectionGrid rates={rates} />
      </main>
      <Footer
        note="Ask for today’s making estimate on WhatsApp."
        links={[
          { href: "/rates", label: "Today’s rates" },
          { href: "/contact", label: "Book an appointment" },
          { href: WHATSAPP_URL, label: "WhatsApp", external: true },
        ]}
      />
    </>
  );
}
