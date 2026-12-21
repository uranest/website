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
        <h1 className="display">Ura</h1>
        <p className="lede">Statically typed. C and LLVM. Explicit memory. Native libraries included.</p>
        <div className="hero-actions">
          <HeroCta primary label="Get Started" href="/docs/start/install" go={navigate} />
          <HeroCta label="Explore Libraries" href="/docs/library/core" go={navigate} />
        </div>
        <HeroStage />
      </section>

      <section className="wrap section" id="projects">
        <h2 className="display" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>Projects</h2>
        <p className="lede eco-lede">Apps and demos written in Ura. Open a card for the repo and how to run it.</p>
        <LibGallery gallery="projects" />
      </section>

      <section className="wrap section" id="libraries">
        <h2 className="display" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>Libraries</h2>
        <p className="lede eco-lede">Reusable packages. Open a card for install, a small example, and the API.</p>
        <LibGallery gallery="libraries" />
      </section>

      <section className="wrap section" id="install">
        <h2 className="display" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)" }}>Get the compiler</h2>
        <p className="lede">Indentation instead of braces. Machine code through LLVM. This site is built with UraJS.</p>
        <PipeGraph />
        <InstallBox />
      </section>

      <section className="wrap section" id="language">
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
