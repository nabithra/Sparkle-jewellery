import { ContactForm } from "@/components/ContactForm";
import { Footer } from "@/components/Footer";
import { Photo } from "@/components/Photo";
import { pageMetadata } from "@/lib/seo";
import { INSTAGRAM_URL, PHONE_DISPLAY, WHATSAPP_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: "WhatsApp is the fastest way to enquire about a design, today’s rate, or an appointment with Sparkle Jewellery.",
  path: "/contact",
  image: "/images/edit/necklace-story.jpg",
});

export default function ContactPage() {
  return (
    <>
      <main className="wrap">
        <section className="page-hero">
          <p className="eyebrow">Order online or visit by appointment</p>
          <h1>Contact Sparkle</h1>
          <p>WhatsApp is the fastest way to enquire about a design, today’s rate, or an appointment.</p>
        </section>
        <section className="contact-grid" style={{ marginBottom: 88 }}>
          <div>
            <h2>Send an enquiry</h2>
            <ContactForm />
          </div>
          <div>
            <Photo src="/images/edit/necklace-story.jpg" alt="Diamond necklace from Sparkle Jewellery" width={900} height={1125} sizes="(max-width: 980px) 100vw, 50vw" />
            <p>
              <strong>WhatsApp</strong>
              <br />
              <a href={WHATSAPP_URL}>{PHONE_DISPLAY}</a>
            </p>
            <p>
              <strong>Instagram</strong>
              <br />
              <a href={INSTAGRAM_URL}>@sparklejewelleryofficial</a>
            </p>
            <p>
              <strong>Visits</strong>
              <br />
              Private showroom visits by appointment in Chennai, or private video consultations for NRI and outstation families, confirmed on WhatsApp.
            </p>
          </div>
        </section>
      </main>
      <Footer links={[]} />
    </>
  );
}
