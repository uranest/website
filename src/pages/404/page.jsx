import Ura from "ura";
import Link from "../../components/Link.jsx";

function Missing() {
  return (
    <section className="wrap section page-in">
      <p className="kicker">404</p>
      <h1 className="display" style="font-size:clamp(2rem,4vw,3.2rem)">No page here</h1>
      <p className="lede">This path is not on the site.</p>
      <Link href="/">Home</Link>
    </section>
  );
}

export default {
  page: Missing,
  title: "Not found — Ura",
};
