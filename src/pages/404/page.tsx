import Ura from "ura";
import Link from "@/components/Link.js";

function Missing() {
  return (
    <section className="wrap-code section page-in py-[var(--space-section)]">
      <p className="kicker">404</p>
      <h1 className="display text-[clamp(2rem,4vw,3.2rem)]">This path is not a page</h1>
      <p className="lede">Go back to the home page, or open the docs.</p>
      <div className="hero-actions">
        <Link href="/" className="btn btn-primary">Home</Link>
        <Link href="/docs" className="btn">Docs</Link>
      </div>
    </section>
  );
}

export default {
  page: Missing,
  title: "Not found",
};
