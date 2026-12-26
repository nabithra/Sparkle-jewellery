import { Footer } from "@/components/Footer";
import { Photo } from "@/components/Photo";
import { loadRates } from "@/lib/load-rates";
import { changeLabel, rupee } from "@/lib/pricing";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 1800;

export const metadata = pageMetadata({
  title: "Today’s Gold & Silver Rates",
  description: "Chennai gold and silver rates for Sparkle Jewellery, shown for guidance and exclusive of GST and making charges.",
  path: "/rates",
  image: "/images/edit/campaign-bangles-emerald.png",
});

function RateValue({ value, change }: { value: number | null | undefined; change?: number | null }) {
  const delta = changeLabel(change);
  return (
    <>
      {rupee(value)}/g
      {delta ? <span className={delta.className}> {delta.text}</span> : null}
    </>
  );
}

export default async function RatesPage() {
  const rates = await loadRates();

  return (
    <>
      <main>
        <section className="rates-hero">
          <Photo
            src="/images/edit/campaign-bangles-emerald.png"
            alt="Emerald and diamond bangles on green velvet"
            fill
            priority
            sizes="100vw"
          />
          <div className="rates-hero-copy">
            <p className="eyebrow">
              Chennai · <span>{rates?.rateDate || "today"}</span>
            </p>
            <h1>Today’s metal</h1>
            <p>Chennai gold and silver rates, shown for guidance.</p>
          </div>
        </section>

        <section className="rates-board">
          <div className="wrap">
            <div className="rates-board-grid">
              <article className="rate-lead">
                <span>22K gold / gram</span>
                <strong>
                  <RateValue value={rates?.gold.k22} change={rates?.gold.k22Change} />
                </strong>
                <p>The usual purity for gold jewellery.</p>
              </article>
              <div className="rate-side">
                <article>
                  <span>24K gold / gram</span>
                  <strong>
                    <RateValue value={rates?.gold.k24} change={rates?.gold.k24Change} />
                  </strong>
                </article>
                <article>
                  <span>18K gold / gram</span>
                  <strong>{rupee(rates?.gold.k18)}/g</strong>
                </article>
                <article>
                  <span>Silver / gram</span>
                  <strong>{rupee(rates?.silver.gram)}/g</strong>
                </article>
              </div>
            </div>
            <div className="rates-notes">
              <p>
                {rates?.stale
                  ? "Showing the last saved rates while today’s update is retried."
                  : rates?.unitNote || "Today’s rates could not be loaded. Please try again shortly."}
              </p>
              <p>
                Silver today: {rupee(rates?.silver.kg)}/kg
                {changeLabel(rates?.silver.kgChange) ? (
                  <span className={changeLabel(rates?.silver.kgChange)?.className}>
                    {" "}
                    {changeLabel(rates?.silver.kgChange)?.text}
                  </span>
                ) : null}
              </p>
              {rates?.ibja ? (
                <div className="rates-benchmark">
                  <p>
                    IBJA benchmark for {rates.ibja.date}, {rates.ibja.session} session: 22K {rupee(rates.ibja.gold22)}/g, 24K{" "}
                    {rupee(rates.ibja.gold24)}/g, silver {rupee(rates.ibja.silverKg)}/kg.
                  </p>
                  <p className="note">{rates.ibja.attribution}</p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        <section className="rates-tools">
          <div className="wrap">
            <div className="rates-guide">
              <Photo src="/images/edit/gold-detail.jpg" alt="Marquise gold bangle on green velvet" width={800} height={1000} sizes="(max-width: 980px) 100vw, 40vw" />
              <div>
                <p className="eyebrow">Reading the rate</p>
                <h2>Purity, then the day’s figure</h2>
                <p>
                  22K is the usual purity for gold jewellery. 18K is common for diamond pieces. These are Chennai market
                  rates and can move before a final bill is prepared.
                </p>
                <p>Send the design on WhatsApp and the studio will confirm weight, purity, and the day’s calculation.</p>
                <a
                  className="btn btn-line"
                  href="https://wa.me/919840499741?text=Hello%20Sparkle%2C%20please%20share%20today%27s%20rate%20for%20a%20jewellery%20enquiry."
                >
                  Ask for today’s quote
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer
        note="Rates are refreshed automatically and shown for guidance."
        links={[
          { href: "/collections", label: "Collections" },
          { href: "/contact", label: "Contact" },
          { href: "https://www.goodreturns.in/gold-rates/chennai.html", label: "Rate source", external: true },
        ]}
      />
    </>
  );
}
