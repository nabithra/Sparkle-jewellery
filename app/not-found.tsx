import Link from "next/link";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <main className="wrap product-page">
        <section className="page-hero">
          <p className="eyebrow">The studio edit</p>
          <h1>Piece not found</h1>
          <p>That design is not in the current edit.</p>
          <div className="hero-actions">
            <Link className="btn btn-dark" href="/collections">
              Back to collections
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
