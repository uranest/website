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
          <div className="hero-copy indent-reveal is-in">
            <p className="kicker">Language</p>
            <h1 className="display">Ura</h1>
            <div className="hero-actions">
              <HeroCta primary label="Install" href="/docs/start/install" go={navigate} />
              <HeroCta label="Open the workshop" href="/docs/start/intro" go={navigate} />
            </div>
            <ol className="hero-marks">
              <li><span>01</span> colon opens a block</li>
              <li><span>02</span> the body steps in</li>
              <li><span>03</span> LLVM 12 writes the machine code</li>
            </ol>
          </div>
          <div className="hero-live">
            <HeroStage />
          </div>
        </div>
      </section>

      <section className="section indent-reveal" id="libraries">
        <div className="wrap-code">
          <p className="kicker">Libraries</p>
          <h2 className="display section-title">Libraries</h2>
        </div>
        <div className="wrap-code">
          <LibGallery gallery="libraries" />
        </div>
      </section>

      <section className="section indent-reveal" id="speed">
        <div className="wrap-code">
          <p className="kicker">Benchmark</p>
          <h2 className="display section-title">Backend benchmark</h2>
        </div>
        <div className="wrap-code">
          <BenchChart />
        </div>
      </section>

      <section className="section indent-reveal" id="projects">
        <div className="wrap-code">
          <p className="kicker">Projects</p>
          <h2 className="display section-title">Projects</h2>
        </div>
        <div className="wrap-code">
          <LibGallery gallery="projects" />
        </div>
      </section>

      <section className="section indent-reveal" id="install">
        <div className="wrap-code">
          <p className="kicker">Install</p>
          <h2 className="display section-title">Get the compiler</h2>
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
