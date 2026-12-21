import Ura, { navigate } from "ura";
import InstallBox from "../../components/InstallBox.js";
import PipeGraph from "../../components/PipeGraph.js";
import HeroStage, { HeroCta } from "../../components/HeroStage.js";
import LibGallery from "../../components/LibGallery.js";
import FeatStage from "../../components/FeatStage.js";

function Home() {
  return (
    <div className="page-in">
      <section className="wrap hero" id="hero">
        <p className="kicker">ura 0.0.1</p>
        <h1 className="display">Ura</h1>
        <p className="lede">Statically typed. C and LLVM. Explicit memory. Native libraries included.</p>
        <div className="hero-actions">
          <HeroCta primary label="Get Started" href="/docs/start/install" go={navigate} />
          <HeroCta label="Explore Libraries" href="/docs/library/core" go={navigate} />
        </div>
        <HeroStage />
      </section>

      <section className="wrap section" id="ecosystem">
        <p className="kicker">ecosystem</p>
        <h2 className="display" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>Libraries</h2>
        <p className="lede eco-lede">Each library and demo lives in its own repo. Open a card for install, a small example, and the API.</p>
        <LibGallery />
      </section>

      <section className="wrap section" id="install">
        <p className="kicker">install</p>
        <h2 className="display" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>Get the compiler</h2>
        <p className="lede">Indentation instead of braces. Machine code through LLVM. This site is built with UraJS.</p>
        <PipeGraph />
        <InstallBox />
      </section>

      <section className="wrap section" id="language">
        <p className="kicker">language</p>
        <h2 className="display" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>How Ura thinks</h2>
        <p className="lede">Types, control, functions, structs, match, memory, modules, templates, HTTP, and C. Pick a feature. The pane shows real Ura.</p>
        <FeatStage />
      </section>
    </div>
  );
}

export default {
  page: Home,
  title: "Ura",
};
