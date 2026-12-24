import Ura, { navigate } from "ura";
import InstallBox from "@/components/InstallBox.js";
import PipeGraph from "@/components/PipeGraph.js";
import HeroStage, { HeroCta } from "@/components/HeroStage.js";
import LibGallery from "@/components/LibGallery.js";
import BenchChart from "@/components/BenchChart.js";

function Home() {
  return (
    <div className="page-in">
      <section className="hero" id="hero">
        <div className="wrap-code hero-board">
          <div className="hero-copy">
            <p className="kicker">Language</p>
            <h1 className="display">Ura</h1>
            <div className="hero-actions">
              <HeroCta primary label="Install" href="/docs/start/install" go={navigate} />
              <HeroCta label="Open the workshop" href="/docs/start/intro" go={navigate} />
            </div>
          </div>
          <div className="hero-live">
            <HeroStage />
          </div>
        </div>
      </section>

      <section className="section" id="libraries">
        <div className="wrap-code">
          <p className="kicker">Libraries</p>
          <h2 className="display section-title">Libraries</h2>
          <p className="lede">Packages you add with ura install. All of them live in <a href="https://github.com/uranest" target="_blank" rel="noreferrer">github.com/uranest</a>.</p>
        </div>
        <div className="wrap-code">
          <LibGallery gallery="libraries" />
        </div>
      </section>

      <section className="section" id="tools">
        <div className="wrap-code">
          <p className="kicker">Tools</p>
          <h2 className="display section-title">Tools</h2>
          <p className="lede">The compiler, editor support, and what this site is built with. Also in <a href="https://github.com/uranest" target="_blank" rel="noreferrer">github.com/uranest</a>.</p>
        </div>
        <div className="wrap-code">
          <LibGallery gallery="tools" />
        </div>
      </section>

      <section className="section" id="speed">
        <div className="wrap-code">
          <p className="kicker">Benchmark</p>
          <h2 className="display section-title">Backend benchmark</h2>
        </div>
        <div className="wrap-code">
          <BenchChart />
        </div>
      </section>

      <section className="section" id="projects">
        <div className="wrap-code">
          <p className="kicker">Projects</p>
          <h2 className="display section-title">Projects</h2>
          <p className="lede">Games, apps, and demos written in Ura. Each one lives in <a href="https://github.com/mohammedhrima" target="_blank" rel="noreferrer">github.com/mohammedhrima</a> as ura-&lt;name&gt;.</p>
        </div>
        <div className="wrap-code">
          <LibGallery gallery="projects" />
        </div>
      </section>

      <section className="section" id="install">
        <div className="wrap-code">
          <p className="kicker">Install</p>
          <h2 className="display section-title">Get the compiler</h2>
          <p className="lede">Compiling a file walks these steps. ura install fetches packages into ~/.ura/deps.</p>
        </div>
        <div className="wrap-code">
          <PipeGraph />
          <InstallBox />
        </div>
      </section>
    </div>
  );
}

export default {
  page: Home,
  title: "Ura",
};
