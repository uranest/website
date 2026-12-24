import Ura, { navigate } from "ura";
import InstallBox from "@/components/InstallBox.js";
import PipeGraph from "@/components/PipeGraph.js";
import HeroStage, { HeroCta } from "@/components/HeroStage.js";
import LibGallery from "@/components/LibGallery.js";
import BenchChart from "@/components/BenchChart.js";
import { bootHomeWalk } from "@/services/motion.js";

function Home() {
  return (
    <div className="page-in home-walk">
      <section className="hero home-page" id="hero">
        <div className="home-page-body wrap-code hero-board">
          <div className="hero-copy">
            <p className="kicker">Language</p>
            <h1 className="display">Ura</h1>
            <div className="hero-actions">
              <HeroCta primary label="Install" href="/docs/start/install" go={navigate} />
              <HeroCta label="Introduction" href="/docs/start/intro" go={navigate} />
            </div>
          </div>
          <div className="hero-live">
            <HeroStage />
          </div>
        </div>
      </section>

      <section className="section home-page" id="libraries">
        <div className="home-page-body wrap-code">
          <p className="kicker">Libraries</p>
          <h2 className="section-title">Libraries</h2>
          <p className="lede">Packages you add with ura install: graphics, http, llvm, cuda, docker, and the rest. All of them live in <a href="https://github.com/uranest" target="_blank" rel="noreferrer">github.com/uranest</a>.</p>
          <LibGallery gallery="libraries" />
        </div>
      </section>

      <section className="section home-page" id="tools">
        <div className="home-page-body wrap-code">
          <p className="kicker">Tools</p>
          <h2 className="section-title">Tools</h2>
          <p className="lede">Compiling a file walks these steps.</p>
          <PipeGraph />
        </div>
      </section>

      <section className="section home-page" id="speed">
        <div className="home-page-body wrap-code">
          <p className="kicker">Benchmark</p>
          <h2 className="section-title">Backend benchmark</h2>
          <p className="lede">req/s · cold start · memory</p>
          <BenchChart />
        </div>
      </section>

      <section className="section home-page" id="projects">
        <div className="home-page-body wrap-code">
          <p className="kicker">Projects</p>
          <h2 className="section-title">Projects</h2>
          <p className="lede">Games, apps, and demos built with those tools, like snake and tetris. Each one lives in <a href="https://github.com/mohammedhrima" target="_blank" rel="noreferrer">github.com/mohammedhrima</a> as ura-&lt;name&gt;.</p>
          <LibGallery gallery="projects" />
        </div>
      </section>

      <section className="section home-page" id="install">
        <div className="home-page-body wrap-code">
          <p className="kicker">Install</p>
          <h2 className="section-title">Get the compiler</h2>
          <p className="lede">The curl line comes from this site. It downloads the release binary and adds ~/.local/bin to PATH.</p>
          <InstallBox />
        </div>
      </section>
      <exec call={() => bootHomeWalk()} />
    </div>
  );
}

export default {
  page: Home,
  title: "Ura",
};
